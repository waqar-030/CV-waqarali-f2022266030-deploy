import React from "react";
import assets from "./assets/asset.js";
import "./App.css";
import "./header.css";
export default function Header() {
    const { profile } = assets;
    return (
        <header className="header"style={{backgroundColor:"lightblue",color:"white"}}>
            <div className="header-inner">
                <img src={profile} style={{width: 300,height:300}} alt="Profile" className="profile-pic" />
                <div className="header-info">
                    <h1 className="name">Waqar Ali</h1>
                    <p className="title">Frontend Developer · Web Developer</p>
                    <div className="meta">
                        <span>Quetta, Pakistan</span>
                        <span> • </span>
                        <a href="waqarali123@example.com" className="email">waqarali123@example.com</a>
                    </div>
                </div>
            </div>
        </header>
    );
}