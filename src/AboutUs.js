import React from "react";
import "./App.css"; // стили пока будут тут

function AboutUs() {
  return (
    <div className="about-container">
      <h1 className="about-title">Добро пожаловать!</h1>
      <p className="about-text">
        Добро пожаловать в депо будущего приложения! Это информация обо мне:  
        Я студентка КБТУ, 4 курс ШИТиИ.
      </p>

      <div className="contacts">
        <h2 className="contacts-title">Персональная информация для связи</h2>
        <ul className="contacts-list">
          <li>Email: example@gmail.com</li>
          <li>
            GitHub:{" "}
            <a
              href="https://github.com/Zhalgaspayeva"
              target="_blank"
              rel="noreferrer"
            >
              Zhalgaspayeva
            </a>
          </li>
          <li>Telegram: @yourusername</li>
        </ul>
      </div>
    </div>
  );
}

export default AboutUs;
