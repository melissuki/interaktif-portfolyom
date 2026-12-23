// Melis'in radyosu: Spotify uygulamasının "şarkı değişti" haberini dinler ve portfolyoya imzalı olarak iletir.
// Spotify'ı kontrol etmez, şifre bilmez. Yalnızca şarkının adı, sanatçısı, Spotify numarası ve kalan süresi gider.
import Foundation
import CryptoKit
let dir = URL(fileURLWithPath: CommandLine.arguments[0]).deletingLastPathComponent(), keyFile = dir.appendingPathComponent("anahtar")
let site = URL(string: ProcessInfo.processInfo.environment["RADYO"] ?? "https://interaktif-portfolyom.vercel.app/api/radio?do=yayin")!
func key() -> Curve25519.Signing.PrivateKey {
  if let d = try? Data(contentsOf: keyFile), let k = try? Curve25519.Signing.PrivateKey(rawRepresentation: d) { return k }
  let k = Curve25519.Signing.PrivateKey()
  guard FileManager.default.createFile(atPath: keyFile.path, contents: k.rawRepresentation, attributes: [.posixPermissions: 0o600]) else { fatalError("anahtar yazılamadı") }
  return k
}
let k = key()
if CommandLine.arguments.contains("--acik-anahtar") { print(k.publicKey.rawRepresentation.base64EncodedString()); exit(0) }
var turn = 0
func send(_ song: [String: Any], _ mine: Int, _ left: Int = 4) {
  guard mine == turn else { return } // bu arada başka şarkıya geçildi
  var b = song; b["t"] = Int(Date().timeIntervalSince1970 * 1000)
  guard let d = try? JSONSerialization.data(withJSONObject: b), let s = try? k.signature(for: d) else { return }
  var r = URLRequest(url: site, timeoutInterval: 10); r.httpMethod = "POST"; r.httpBody = d
  r.setValue("application/json", forHTTPHeaderField: "content-type"); r.setValue(s.base64EncodedString(), forHTTPHeaderField: "x-imza")
  URLSession.shared.dataTask(with: r) { _, a, _ in
    let c = (a as? HTTPURLResponse)?.statusCode ?? 0; print(ISO8601DateFormatter().string(from: Date()), c); fflush(stdout)
    if (c == 0 || c >= 500) && left > 0 { DispatchQueue.main.asyncAfter(deadline: .now() + 6) { send(song, mine, left - 1) } }
  }.resume()
}
DistributedNotificationCenter.default().addObserver(forName: Notification.Name("com.spotify.client.PlaybackStateChanged"), object: nil, queue: .main) { n in
  let i = n.userInfo ?? [:], on = (i["Player State"] as? String) == "Playing", id = i["Track ID"] as? String ?? ""
  var b: [String: Any] = ["on": false]
  if on, id.hasPrefix("spotify:track:") || id.hasPrefix("spotify:episode:") {
    let len = (i["Duration"] as? NSNumber)?.doubleValue ?? 0, pos = (i["Playback Position"] as? NSNumber)?.doubleValue ?? 0
    b = ["on": true, "id": id, "title": i["Name"] as? String ?? "", "by": i["Artist"] as? String ?? i["Album"] as? String ?? "", "left": Int(max(0, len - pos * 1000))]
  }
  turn += 1; let mine = turn
  DispatchQueue.main.asyncAfter(deadline: .now() + 1) { send(b, mine) } // hızlı geçilen şarkılar gönderilmez
}
RunLoop.main.run()
