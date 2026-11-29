/* 뒤로가기(bfcache)로 복원된 보호 화면은 세션을 확인하기 전까지 숨기고, 로그아웃 상태면 로그인 화면으로 보낸다. */
window.addEventListener("pageshow", (e) => {
  if (!e.persisted) return;
  const root = document.documentElement;
  root.style.visibility = "hidden";
  fetch("/api/auth/me", { credentials: "same-origin", cache: "no-store" })
    .then((r) => {
      if (r.status === 401) location.replace("/");
      else root.style.visibility = "";
    })
    .catch(() => { root.style.visibility = ""; });
});
