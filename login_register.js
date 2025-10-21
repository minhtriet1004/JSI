import { 
  getAuth, 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword 
} from "https://www.gstatic.com/firebasejs/12.3.0/firebase-auth.js";

import { 
  getFirestore, 
  doc, 
  setDoc 
} from "https://www.gstatic.com/firebasejs/12.3.0/firebase-firestore.js";

import { app } from "./config.js";

const formRegister = document.querySelector(".form-register");

formRegister.addEventListener("submit", (e) => {
  e.preventDefault();

  const email = document.getElementById("InputEmail").value.trim();
  const password = document.getElementById("InputPassword").value.trim();
  const cpwd = document.getElementById("InputConfirmPassword").value.trim();

  if (!email || !password || !cpwd) {
    alert("Vui lòng nhập đầy đủ thông tin");
    return;
  }

  if (password !== cpwd) {
    alert("Mật khẩu không khớp");
    return;
  }

  const auth = getAuth(app);
  createUserWithEmailAndPassword(auth, email, password)
    .then(async (userCredential) => {
      const user = userCredential.user;
      alert("Đăng ký thành công!");

      const db = getFirestore(app);
      await setDoc(doc(db, "users", user.uid), {
        email: email,
        password: password, 
      });

      formRegister.reset();
      window.location.href = "./login.html";
    })
    .catch((error) => {
      alert(error.message);
    });
});

const formLogin = document.querySelector(".form-login");

formLogin.addEventListener("submit", async (e) => {
  e.preventDefault();

  const email = document.getElementById("InputEmail1").value.trim();
  const password = document.getElementById("InputPassword1").value.trim();

  if (!email || !password) {
    alert("Vui lòng nhập đầy đủ thông tin");
    return;
  }

  try {
    const auth = getAuth(app);
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;
    alert("Đăng nhập thành công!");
    localStorage.setItem("loggedInUserId", user.uid);
    window.location.href = "./index.html";
  } catch (error) {
    alert("Đăng nhập thất bại: " + error.message);
  }
});