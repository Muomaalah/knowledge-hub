/* Personal sign-in gate for Knowledge Hub.
   IMPORTANT: this is a SOFT, client-side gate on a public static site. It gives a
   private feel but is NOT strong security — the content data files are publicly
   readable, so a determined visitor can bypass it. The credential is stored only as a
   salted PBKDF2-HMAC-SHA256 hash (never plaintext); even so, prefer a UNIQUE password
   you don't use anywhere else. For real access control, host privately behind auth. */
const { useState: useStateAuth } = React;

(function () {
  var SALT = "400d30f4a687a6c57e23b30ce2925ee6", ITERS = 200000, HASH = "d3a1b9266a3c8bcd636f48a1da460b6fd6e4cf7f66c545897e4642252ed7abcf", KEY = "kh_auth_v1";
  function toHex(buf) { return Array.from(new Uint8Array(buf)).map(function (b) { return b.toString(16).padStart(2, "0"); }).join(""); }
  function fromHex(h) { var a = new Uint8Array(h.length / 2); for (var i = 0; i < a.length; i++) a[i] = parseInt(h.substr(i * 2, 2), 16); return a; }
  async function derive(email, password) {
    var input = new TextEncoder().encode((email || "").trim().toLowerCase() + " " + (password || ""));
    var km = await crypto.subtle.importKey("raw", input, "PBKDF2", false, ["deriveBits"]);
    var bits = await crypto.subtle.deriveBits({ name: "PBKDF2", salt: fromHex(SALT), iterations: ITERS, hash: "SHA-256" }, km, 256);
    return toHex(bits);
  }
  function eq(a, b) { if (a.length !== b.length) return false; var r = 0; for (var i = 0; i < a.length; i++) r |= a.charCodeAt(i) ^ b.charCodeAt(i); return r === 0; }
  window.AUTH = {
    isAuthed: function () { try { return localStorage.getItem(KEY) === "1"; } catch (e) { return false; } },
    setAuthed: function () { try { localStorage.setItem(KEY, "1"); } catch (e) {} },
    signOut: function () { try { localStorage.removeItem(KEY); } catch (e) {} location.reload(); },
    verify: async function (email, password) { try { return eq(await derive(email, password), HASH); } catch (e) { return false; } }
  };
})();

function LoginGate({ onSuccess }) {
  const [email, setEmail] = useStateAuth("");
  const [pw, setPw] = useStateAuth("");
  const [busy, setBusy] = useStateAuth(false);
  const [err, setErr] = useStateAuth("");

  async function submit(e) {
    e.preventDefault();
    if (busy) return;
    setBusy(true); setErr("");
    const ok = await window.AUTH.verify(email, pw);
    if (ok) { window.AUTH.setAuthed(); onSuccess(); }
    else { setBusy(false); setErr("Incorrect email or password."); }
  }

  return (
    <div className="login-screen">
      <form className="login-card" onSubmit={submit}>
        <div className="login-brand">
          <div className="login-mark"><Icon name="layers" size={22} /></div>
          <div>
            <div className="login-title">Knowledge Hub</div>
            <div className="login-sub">GWCL · Private library</div>
          </div>
        </div>
        <p className="login-lede">Sign in to open your study library.</p>
        <label className="login-field"><span>Email</span>
          <input type="email" autoComplete="username" value={email} onChange={e => setEmail(e.target.value)} autoFocus spellCheck={false} />
        </label>
        <label className="login-field"><span>Password</span>
          <input type="password" autoComplete="current-password" value={pw} onChange={e => setPw(e.target.value)} />
        </label>
        {err ? <div className="login-err">{err}</div> : null}
        <button className="btn primary lg login-btn" type="submit" disabled={busy}>{busy ? "Checking…" : "Sign in"}</button>
        <div className="login-note">Personal access gate · your study progress stays on this device.</div>
      </form>
    </div>
  );
}
window.LoginGate = LoginGate;
