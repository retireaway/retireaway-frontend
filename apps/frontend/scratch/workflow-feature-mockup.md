```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Retireaway — Workflow Mockup</title>
    <style>
      :root {
        --navy: #0e2233;
        --navy2: #16324a;
        --sand: #e8c87e;
        --sand-dark: #c9a552;
        --bg: #f6f4ef;
        --card: #ffffff;
        --ink: #22303c;
        --muted: #7a8894;
        --line: #e6e1d6;
        --green: #2e8b57;
        --amber: #c77b1e;
        --red: #b34040;
        --plan: #3b6ea5;
        --move: #c77b1e;
        --settle: #2e8b57;
      }
      * {
        box-sizing: border-box;
        margin: 0;
        padding: 0;
      }
      body {
        font-family: "Helvetica Neue", Arial, sans-serif;
        background: var(--bg);
        color: var(--ink);
        min-height: 100vh;
      }
      h1,
      h2,
      h3,
      .serif {
        font-family: Georgia, "Times New Roman", serif;
      }

      /* ===== top bar ===== */
      .topbar {
        background: var(--navy);
        color: #fff;
        display: flex;
        align-items: center;
        gap: 32px;
        padding: 0 28px;
        height: 60px;
        position: sticky;
        top: 0;
        z-index: 50;
      }
      .logo {
        font-family: Georgia, serif;
        font-size: 20px;
        letter-spacing: 0.5px;
      }
      .logo span {
        color: var(--sand);
      }
      .nav {
        display: flex;
        gap: 6px;
        height: 100%;
      }
      .nav button {
        background: none;
        border: none;
        color: #b9c5cf;
        font-size: 15px;
        padding: 0 18px;
        cursor: pointer;
        height: 100%;
        border-bottom: 3px solid transparent;
      }
      .nav button.active {
        color: #fff;
        border-bottom-color: var(--sand);
      }
      .nav button:hover {
        color: #fff;
      }
      .avatar {
        margin-left: auto;
        width: 34px;
        height: 34px;
        border-radius: 50%;
        background: var(--sand);
        color: var(--navy);
        display: flex;
        align-items: center;
        justify-content: center;
        font-weight: 700;
        font-size: 14px;
      }

      .view {
        display: none;
        max-width: 1060px;
        margin: 0 auto;
        padding: 32px 24px 80px;
      }
      .view.active {
        display: block;
      }
      .kicker {
        font-size: 12px;
        letter-spacing: 2px;
        text-transform: uppercase;
        color: var(--muted);
        margin-bottom: 6px;
      }
      .pagetitle {
        font-size: 30px;
        color: var(--navy);
        margin-bottom: 6px;
      }
      .pagesub {
        color: var(--muted);
        font-size: 15px;
        margin-bottom: 28px;
      }

      /* ===== destinations (browse) ===== */
      .desttablewrap {
        background: var(--card);
        border: 1px solid var(--line);
        border-radius: 14px;
        overflow-x: auto;
      }
      .desttable {
        width: 100%;
        border-collapse: collapse;
        font-size: 14px;
        min-width: 760px;
      }
      .desttable th {
        text-align: left;
        font-size: 11.5px;
        letter-spacing: 1.2px;
        text-transform: uppercase;
        color: var(--muted);
        font-weight: 600;
        padding: 14px 14px;
        border-bottom: 1px solid var(--line);
        white-space: nowrap;
      }
      .desttable td {
        padding: 13px 14px;
        border-bottom: 1px solid var(--line);
      }
      .desttable tbody tr {
        cursor: pointer;
      }
      .desttable tbody tr:hover {
        background: var(--bg);
      }
      .desttable tbody tr:last-child td {
        border-bottom: none;
      }
      .dname {
        font-weight: 700;
        color: var(--navy);
        white-space: nowrap;
        font-size: 15px;
      }
      .minibadge {
        font-size: 10px;
        background: var(--sand);
        color: var(--navy);
        border-radius: 999px;
        padding: 2px 8px;
        font-weight: 700;
        letter-spacing: 0.5px;
        text-transform: uppercase;
        margin-left: 6px;
        vertical-align: 2px;
      }
      .g {
        display: inline-block;
        min-width: 34px;
        text-align: center;
        border-radius: 8px;
        padding: 4px 7px;
        font-weight: 700;
        font-size: 13px;
      }
      .gA {
        background: #e4f1e9;
        color: var(--green);
      }
      .gB {
        background: #e7eef6;
        color: var(--plan);
      }
      .gC {
        background: #f7ecdc;
        color: var(--amber);
      }
      .gD {
        background: #f8e9e9;
        color: var(--red);
      }
      .g.overall {
        min-width: 40px;
        font-size: 14.5px;
        border-width: 2px;
      }
      .matchmini {
        display: inline-block;
        background: var(--navy);
        color: var(--sand);
        font-family: Georgia, serif;
        font-weight: 700;
        border-radius: 8px;
        padding: 5px 10px;
        font-size: 14px;
      }
      .destnote {
        font-size: 13px;
        color: var(--muted);
        margin-top: 14px;
        line-height: 1.6;
      }
      .destnote b {
        color: var(--navy);
      }

      /* ===== discover ===== */
      .prefs {
        background: var(--card);
        border: 1px solid var(--line);
        border-radius: 12px;
        padding: 14px 20px;
        display: flex;
        gap: 14px;
        flex-wrap: wrap;
        align-items: center;
        margin-bottom: 26px;
        font-size: 13px;
        color: var(--muted);
      }
      .pref {
        background: var(--bg);
        border: 1px solid var(--line);
        border-radius: 999px;
        padding: 6px 14px;
        color: var(--ink);
      }
      .pref b {
        color: var(--navy);
      }
      .editprefs {
        margin-left: auto;
        color: var(--plan);
        cursor: pointer;
        font-size: 13px;
      }
      .grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
        gap: 20px;
      }
      .match {
        background: var(--card);
        border: 1px solid var(--line);
        border-radius: 14px;
        overflow: hidden;
        transition: box-shadow 0.15s;
      }
      .match:hover {
        box-shadow: 0 6px 24px rgba(14, 34, 51, 0.1);
      }
      .match .banner {
        height: 110px;
        display: flex;
        align-items: flex-end;
        padding: 14px 18px;
        color: #fff;
        font-family: Georgia, serif;
        font-size: 22px;
        text-shadow: 0 1px 6px rgba(0, 0, 0, 0.4);
        position: relative;
      }
      .popbadge {
        position: absolute;
        top: 12px;
        right: 12px;
        background: var(--sand);
        color: var(--navy);
        font-family: "Helvetica Neue", Arial, sans-serif;
        font-size: 11px;
        font-weight: 700;
        letter-spacing: 0.8px;
        text-transform: uppercase;
        border-radius: 999px;
        padding: 5px 11px;
        text-shadow: none;
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.25);
      }
      .popcount {
        font-size: 12px;
        color: var(--muted);
        margin-bottom: 12px;
      }
      .popcount b {
        color: var(--sand-dark);
      }
      .match .body {
        padding: 16px 18px 18px;
      }
      .scorerow {
        display: flex;
        align-items: center;
        gap: 10px;
        margin-bottom: 10px;
      }
      .scorebadge {
        background: var(--navy);
        color: var(--sand);
        font-family: Georgia, serif;
        font-size: 18px;
        border-radius: 10px;
        padding: 6px 11px;
        font-weight: 700;
      }
      .scorelabel {
        font-size: 12px;
        color: var(--muted);
        line-height: 1.4;
      }
      .fitline {
        font-size: 13.5px;
        color: var(--ink);
        line-height: 1.55;
        margin-bottom: 14px;
      }
      .btn {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        border: none;
        border-radius: 9px;
        padding: 10px 16px;
        font-size: 14px;
        cursor: pointer;
        font-weight: 600;
      }
      .btn-primary {
        background: var(--navy);
        color: #fff;
      }
      .btn-primary:hover {
        background: var(--navy2);
      }
      .btn-sand {
        background: var(--sand);
        color: var(--navy);
      }
      .btn-sand:hover {
        background: var(--sand-dark);
      }
      .btn-ghost {
        background: none;
        color: var(--plan);
        padding: 10px 10px;
      }
      .btn.added {
        background: #e8f2ea;
        color: var(--green);
        cursor: default;
      }

      /* ===== journey ===== */
      .whatsnext {
        background: var(--navy);
        color: #fff;
        border-radius: 14px;
        padding: 20px 24px;
        margin-bottom: 30px;
      }
      .whatsnext h3 {
        color: var(--sand);
        font-size: 15px;
        letter-spacing: 1.5px;
        text-transform: uppercase;
        margin-bottom: 12px;
        font-family: "Helvetica Neue", Arial, sans-serif;
        font-weight: 600;
      }
      .nextitem {
        display: flex;
        align-items: center;
        gap: 14px;
        padding: 10px 0;
        border-top: 1px solid rgba(255, 255, 255, 0.12);
        font-size: 14.5px;
        cursor: pointer;
      }
      .nextitem:hover .nexttask {
        text-decoration: underline;
      }
      .duechip {
        background: rgba(232, 200, 126, 0.15);
        color: var(--sand);
        border-radius: 6px;
        padding: 3px 9px;
        font-size: 12px;
        white-space: nowrap;
        min-width: 92px;
        text-align: center;
      }
      .duechip.urgent {
        background: rgba(224, 116, 116, 0.2);
        color: #f0a3a3;
      }
      .nextcountry {
        color: #9db2c2;
        font-size: 13px;
        min-width: 74px;
      }
      .jcards {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
        gap: 20px;
      }
      .jcard {
        background: var(--card);
        border: 1px solid var(--line);
        border-radius: 14px;
        padding: 20px 22px;
        cursor: pointer;
        transition: box-shadow 0.15s;
      }
      .jcard:hover {
        box-shadow: 0 6px 24px rgba(14, 34, 51, 0.1);
      }
      .jcard .head {
        display: flex;
        align-items: center;
        gap: 12px;
        margin-bottom: 14px;
      }
      .flag {
        font-size: 26px;
      }
      .jcard h3 {
        font-size: 20px;
        color: var(--navy);
      }
      .stagechip {
        margin-left: auto;
        font-size: 11.5px;
        letter-spacing: 1px;
        text-transform: uppercase;
        padding: 4px 11px;
        border-radius: 999px;
        font-weight: 700;
      }
      .chip-plan {
        background: #e7eef6;
        color: var(--plan);
      }
      .chip-move {
        background: #f7ecdc;
        color: var(--move);
      }
      .chip-settle {
        background: #e4f1e9;
        color: var(--settle);
      }
      .prog {
        height: 7px;
        background: var(--bg);
        border-radius: 99px;
        overflow: hidden;
        margin: 6px 0 8px;
      }
      .prog i {
        display: block;
        height: 100%;
        background: var(--sand-dark);
        border-radius: 99px;
      }
      .jmeta {
        font-size: 12.5px;
        color: var(--muted);
        display: flex;
        justify-content: space-between;
        margin-bottom: 12px;
      }
      .nextline {
        font-size: 13.5px;
        padding: 9px 12px;
        background: var(--bg);
        border-radius: 8px;
        color: var(--ink);
      }
      .nextline b {
        color: var(--amber);
      }
      .addmore {
        border: 2px dashed var(--line);
        border-radius: 14px;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 8px;
        color: var(--muted);
        cursor: pointer;
        min-height: 170px;
        font-size: 14px;
        background: none;
      }
      .addmore:hover {
        border-color: var(--sand-dark);
        color: var(--sand-dark);
      }
      .addmore .plus {
        font-size: 30px;
        line-height: 1;
      }

      /* ===== country detail ===== */
      .backlink {
        color: var(--muted);
        font-size: 13.5px;
        cursor: pointer;
        margin-bottom: 18px;
        display: inline-block;
      }
      .backlink:hover {
        color: var(--navy);
      }
      .cheader {
        background: linear-gradient(120deg, var(--navy) 0%, var(--navy2) 100%);
        color: #fff;
        border-radius: 16px;
        padding: 28px 30px;
        margin-bottom: 26px;
      }
      .cheader .toprow {
        display: flex;
        align-items: flex-start;
        gap: 20px;
      }
      .cheader h1 {
        font-size: 32px;
      }
      .cheader .sub {
        color: #9db2c2;
        font-size: 14px;
        margin-top: 3px;
      }
      .bigscore {
        margin-left: auto;
        text-align: center;
      }
      .bigscore .num {
        font-family: Georgia, serif;
        font-size: 42px;
        color: var(--sand);
        line-height: 1;
      }
      .bigscore .lbl {
        font-size: 11px;
        letter-spacing: 1.5px;
        text-transform: uppercase;
        color: #9db2c2;
        margin-top: 4px;
      }
      .fitbars {
        display: flex;
        gap: 22px;
        margin: 20px 0 18px;
        flex-wrap: wrap;
      }
      .fitbar {
        min-width: 120px;
      }
      .fitbar .l {
        font-size: 11.5px;
        letter-spacing: 1px;
        text-transform: uppercase;
        color: #9db2c2;
        margin-bottom: 5px;
      }
      .fitbar .t {
        height: 6px;
        background: rgba(255, 255, 255, 0.15);
        border-radius: 99px;
        width: 130px;
      }
      .fitbar .t i {
        display: block;
        height: 100%;
        background: var(--sand);
        border-radius: 99px;
      }
      .summary {
        background: rgba(255, 255, 255, 0.07);
        border-left: 3px solid var(--sand);
        border-radius: 0 10px 10px 0;
        padding: 14px 18px;
        font-size: 14.5px;
        line-height: 1.65;
        color: #e8edf2;
      }
      .summary b {
        color: var(--sand);
      }
      .reportrow {
        display: flex;
        align-items: center;
        gap: 12px;
        margin-top: 16px;
        flex-wrap: wrap;
      }
      .reportnote {
        font-size: 12.5px;
        color: #9db2c2;
        flex-basis: 100%;
      }
      .btn-outline2 {
        background: none;
        border: 1px solid rgba(232, 200, 126, 0.5);
        color: var(--sand);
      }
      .btn-outline2:hover {
        border-color: var(--sand);
        background: rgba(232, 200, 126, 0.1);
      }

      .stagenav {
        display: flex;
        gap: 0;
        background: var(--card);
        border: 1px solid var(--line);
        border-radius: 12px;
        overflow: hidden;
        margin-bottom: 24px;
      }
      .stagenav .s {
        flex: 1;
        text-align: center;
        padding: 14px 8px;
        font-size: 14px;
        color: var(--muted);
        position: relative;
        border-right: 1px solid var(--line);
      }
      .stagenav .s:last-child {
        border-right: none;
      }
      .stagenav .s .n {
        font-family: Georgia, serif;
        font-size: 17px;
        display: block;
        margin-bottom: 2px;
      }
      .stagenav .s.current {
        background: var(--navy);
        color: #fff;
      }
      .stagenav .s.current .n {
        color: var(--sand);
      }
      .stagenav .s.done {
        color: var(--green);
      }
      .stagenav .s .st {
        font-size: 11px;
        letter-spacing: 1px;
        text-transform: uppercase;
      }

      .stage {
        background: var(--card);
        border: 1px solid var(--line);
        border-radius: 14px;
        margin-bottom: 18px;
        overflow: hidden;
      }
      .stage .shead {
        display: flex;
        align-items: center;
        gap: 14px;
        padding: 18px 22px;
        cursor: pointer;
        user-select: none;
      }
      .stage .shead h2 {
        font-size: 20px;
        color: var(--navy);
      }
      .stagecount {
        font-size: 13px;
        color: var(--muted);
      }
      .caret {
        margin-left: auto;
        color: var(--muted);
        transition: transform 0.2s;
        font-size: 13px;
      }
      .stage.open .caret {
        transform: rotate(180deg);
      }
      .sbody {
        display: none;
        padding: 0 22px 20px;
      }
      .stage.open .sbody {
        display: block;
      }
      .stage.locked .shead {
        opacity: 0.75;
      }
      .lockchip {
        font-size: 11.5px;
        background: var(--bg);
        border: 1px solid var(--line);
        color: var(--muted);
        border-radius: 999px;
        padding: 4px 11px;
      }

      .task {
        display: flex;
        align-items: flex-start;
        gap: 13px;
        padding: 13px 4px;
        border-top: 1px solid var(--line);
      }
      .task:first-child {
        border-top: none;
      }
      .cb {
        width: 21px;
        height: 21px;
        border: 2px solid #c3ccd4;
        border-radius: 6px;
        cursor: pointer;
        flex-shrink: 0;
        margin-top: 1px;
        display: flex;
        align-items: center;
        justify-content: center;
        background: #fff;
        font-size: 13px;
        color: #fff;
      }
      .task.done .cb {
        background: var(--green);
        border-color: var(--green);
      }
      .task.done .ttitle {
        text-decoration: line-through;
        color: var(--muted);
      }
      .tmain {
        flex: 1;
        min-width: 0;
      }
      .ttitle {
        font-size: 15px;
        font-weight: 600;
        color: var(--ink);
      }
      .ttitle .custom {
        font-size: 11px;
        color: var(--plan);
        background: #e7eef6;
        border-radius: 5px;
        padding: 1px 7px;
        margin-left: 8px;
        font-weight: 600;
        vertical-align: 1px;
      }
      .ttitle .crit {
        font-size: 11px;
        color: var(--red);
        background: #f8e9e9;
        border-radius: 5px;
        padding: 1px 7px;
        margin-left: 8px;
        font-weight: 600;
        vertical-align: 1px;
      }
      .ttitle .origin {
        font-size: 11px;
        color: #6b5a9e;
        background: #efeaf8;
        border-radius: 5px;
        padding: 1px 7px;
        margin-left: 8px;
        font-weight: 600;
        vertical-align: 1px;
      }
      .tsub {
        font-size: 13px;
        color: var(--muted);
        margin-top: 3px;
        line-height: 1.5;
      }
      .tdue {
        font-size: 12.5px;
        margin-top: 6px;
        color: var(--muted);
      }
      .tdue b {
        color: var(--amber);
        font-weight: 600;
      }
      .task.done .tdue b {
        color: var(--muted);
      }
      .partner {
        margin-top: 9px;
        background: #faf6ec;
        border: 1px solid #eee2c4;
        border-radius: 9px;
        padding: 9px 13px;
        display: flex;
        align-items: center;
        gap: 11px;
        font-size: 13px;
      }
      .partner .pv {
        background: var(--sand);
        color: var(--navy);
        border-radius: 6px;
        font-size: 10.5px;
        font-weight: 700;
        letter-spacing: 0.5px;
        padding: 3px 7px;
        text-transform: uppercase;
        white-space: nowrap;
      }
      .partner .pname {
        font-weight: 600;
        color: var(--navy);
      }
      .partner .pdesc {
        color: var(--muted);
      }
      .partner .connect {
        margin-left: auto;
        color: var(--plan);
        font-weight: 600;
        cursor: pointer;
        white-space: nowrap;
      }
      .partner .connect:hover {
        text-decoration: underline;
      }
      .addtask {
        display: flex;
        gap: 10px;
        margin-top: 14px;
        padding-top: 14px;
        border-top: 1px dashed var(--line);
      }
      .addtask input {
        flex: 1;
        border: 1px solid var(--line);
        border-radius: 8px;
        padding: 10px 13px;
        font-size: 14px;
        background: var(--bg);
      }
      .addtask input:focus {
        outline: 2px solid var(--sand);
      }

      .milestone {
        margin: 6px 0 22px;
        background: linear-gradient(120deg, #faf3e0, #f5e9c9);
        border: 1px solid #eadfc0;
        border-radius: 14px;
        padding: 20px 24px;
        display: flex;
        align-items: center;
        gap: 18px;
      }
      .milestone .mtext {
        flex: 1;
      }
      .milestone h3 {
        color: var(--navy);
        font-size: 18px;
        margin-bottom: 3px;
      }
      .milestone p {
        font-size: 13.5px;
        color: #6b6350;
        line-height: 1.5;
      }

      /* ===== partners directory ===== */
      .psection {
        margin-top: 36px;
      }
      .pshead h2 {
        font-size: 24px;
        color: var(--navy);
        margin-bottom: 5px;
      }
      .pshead p {
        font-size: 14px;
        color: var(--muted);
        margin-bottom: 22px;
      }
      .pgroup {
        margin-bottom: 28px;
      }
      .pgroup h3 {
        font-size: 17px;
        color: var(--navy);
        margin-bottom: 13px;
      }
      .pgflag {
        font-size: 19px;
        margin-right: 4px;
      }
      .pgsub {
        font-family: "Helvetica Neue", Arial, sans-serif;
        font-size: 13px;
        color: var(--muted);
        font-weight: 400;
      }
      .pgrid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(255px, 1fr));
        gap: 16px;
      }
      .pcard {
        background: var(--card);
        border: 1px solid var(--line);
        border-radius: 12px;
        padding: 16px 18px;
        display: flex;
        flex-direction: column;
        gap: 6px;
      }
      .pcat {
        font-size: 11px;
        letter-spacing: 1.2px;
        text-transform: uppercase;
        color: var(--sand-dark);
        font-weight: 700;
      }
      .pcname {
        font-size: 15.5px;
        font-weight: 700;
        color: var(--navy);
      }
      .pcdesc {
        font-size: 13px;
        color: var(--ink);
        line-height: 1.5;
      }
      .pcmeta {
        font-size: 12.5px;
        color: var(--muted);
      }
      .stars {
        color: var(--sand-dark);
        letter-spacing: 1px;
      }
      .pchelps {
        font-size: 12px;
        color: var(--muted);
        background: var(--bg);
        border-radius: 7px;
        padding: 7px 10px;
        line-height: 1.5;
      }
      .pchelps b {
        color: var(--plan);
        font-weight: 600;
      }
      .pcbtn {
        margin-top: 6px;
        align-self: flex-start;
        padding: 8px 16px;
        font-size: 13px;
      }

      /* ===== modal ===== */
      .overlay {
        position: fixed;
        inset: 0;
        background: rgba(14, 34, 51, 0.55);
        display: none;
        align-items: center;
        justify-content: center;
        z-index: 100;
        padding: 20px;
      }
      .overlay.show {
        display: flex;
      }
      .modal {
        background: #fff;
        border-radius: 16px;
        max-width: 520px;
        width: 100%;
        padding: 30px 32px;
        max-height: 85vh;
        overflow-y: auto;
      }
      .modal h2 {
        color: var(--navy);
        font-size: 24px;
        margin-bottom: 10px;
      }
      .modal p {
        font-size: 14.5px;
        color: var(--ink);
        line-height: 1.6;
        margin-bottom: 16px;
      }
      .warnbox {
        border: 1px solid #f0d9d9;
        background: #fdf5f5;
        border-radius: 10px;
        padding: 14px 16px;
        margin-bottom: 14px;
      }
      .warnbox h4 {
        font-size: 13px;
        color: var(--red);
        letter-spacing: 0.5px;
        margin-bottom: 8px;
      }
      .warnbox li {
        font-size: 13.5px;
        margin-left: 18px;
        line-height: 1.7;
      }
      .rollbox {
        border: 1px solid var(--line);
        background: var(--bg);
        border-radius: 10px;
        padding: 14px 16px;
        margin-bottom: 20px;
      }
      .rollbox h4 {
        font-size: 13px;
        color: var(--muted);
        letter-spacing: 0.5px;
        margin-bottom: 8px;
      }
      .rollbox li {
        font-size: 13.5px;
        margin-left: 18px;
        line-height: 1.7;
        color: var(--muted);
      }
      .modalbtns {
        display: flex;
        gap: 12px;
        justify-content: flex-end;
      }

      .toast {
        position: fixed;
        bottom: 26px;
        left: 50%;
        transform: translateX(-50%) translateY(80px);
        background: var(--navy);
        color: #fff;
        border-radius: 10px;
        padding: 13px 22px;
        font-size: 14px;
        opacity: 0;
        transition: all 0.3s;
        z-index: 200;
        box-shadow: 0 8px 30px rgba(0, 0, 0, 0.25);
      }
      .toast.show {
        transform: translateX(-50%) translateY(0);
        opacity: 1;
      }
      .toast b {
        color: var(--sand);
      }
    </style>
  </head>
  <body>
    <div class="topbar">
      <div class="logo">Retire<span>away</span></div>
      <div class="nav">
        <button id="nav-destinations" onclick="showView('destinations')">
          Destinations
        </button>
        <button id="nav-discover" class="active" onclick="showView('discover')">
          Discover
        </button>
        <button id="nav-journey" onclick="showView('journey')">
          My Journey
          <span
            id="journeycount"
            style="background:var(--sand);color:var(--navy);border-radius:99px;font-size:11px;padding:1px 7px;font-weight:700;margin-left:4px;"
            >2</span
          >
        </button>
      </div>
      <div class="avatar">T</div>
    </div>

    <!-- ============ ALL DESTINATIONS (BROWSE) ============ -->
    <div class="view" id="view-destinations">
      <div class="kicker">Destinations</div>
      <h1 class="pagetitle">All destinations</h1>
      <p class="pagesub">
        General grades for every destination — the same for everyone. For scores
        personalised to your budget and lifestyle, head to
        <a
          href="#"
          onclick="showView('discover');return false;"
          style="color:var(--plan);"
          >Discover</a
        >.
      </p>

      <div class="prefs" style="margin-bottom:22px;">
        <span>Filter:</span>
        <span class="pref">Region <b>All</b></span>
        <span class="pref">Cost <b>Any</b></span>
        <span class="pref">Healthcare <b>Any</b></span>
        <span class="editprefs">Sort: Overall grade ▾</span>
      </div>

      <div class="desttablewrap">
        <table class="desttable">
          <thead>
            <tr>
              <th>Destination</th>
              <th>Cost of living</th>
              <th>Healthcare</th>
              <th>Visa ease</th>
              <th>Climate</th>
              <th>Safety</th>
              <th>Overall</th>
              <th>Your match</th>
            </tr>
          </thead>
          <tbody>
            <tr
              onclick="toast('Opens the Portugal country guide — free, no sign-up needed')"
            >
              <td class="dname">
                🇵🇹 Portugal <span class="minibadge">★ Popular</span>
              </td>
              <td><span class="g gA">A</span></td>
              <td><span class="g gA">A</span></td>
              <td><span class="g gA">A</span></td>
              <td><span class="g gB">B+</span></td>
              <td><span class="g gA">A</span></td>
              <td><span class="g gA overall">A</span></td>
              <td><span class="matchmini">87</span></td>
            </tr>
            <tr
              onclick="toast('Opens the Spain country guide — free, no sign-up needed')"
            >
              <td class="dname">🇪🇸 Spain</td>
              <td><span class="g gB">B</span></td>
              <td><span class="g gA">A</span></td>
              <td><span class="g gB">B</span></td>
              <td><span class="g gA">A</span></td>
              <td><span class="g gA">A</span></td>
              <td><span class="g gA overall">A−</span></td>
              <td><span class="matchmini">79</span></td>
            </tr>
            <tr
              onclick="toast('Opens the Thailand country guide — free, no sign-up needed')"
            >
              <td class="dname">
                🇹🇭 Thailand <span class="minibadge">★ Popular</span>
              </td>
              <td><span class="g gA">A</span></td>
              <td><span class="g gB">B+</span></td>
              <td><span class="g gB">B</span></td>
              <td><span class="g gB">B</span></td>
              <td><span class="g gB">B</span></td>
              <td><span class="g gB overall">B+</span></td>
              <td><span class="matchmini">84</span></td>
            </tr>
            <tr
              onclick="toast('Opens the Malaysia country guide — free, no sign-up needed')"
            >
              <td class="dname">🇲🇾 Malaysia</td>
              <td><span class="g gA">A</span></td>
              <td><span class="g gB">B+</span></td>
              <td><span class="g gC">C+</span></td>
              <td><span class="g gB">B</span></td>
              <td><span class="g gB">B+</span></td>
              <td><span class="g gB overall">B+</span></td>
              <td><span class="matchmini">74</span></td>
            </tr>
            <tr
              onclick="toast('Opens the Mexico country guide — free, no sign-up needed')"
            >
              <td class="dname">
                🇲🇽 Mexico <span class="minibadge">★ Popular</span>
              </td>
              <td><span class="g gA">A</span></td>
              <td><span class="g gB">B</span></td>
              <td><span class="g gA">A−</span></td>
              <td><span class="g gA">A</span></td>
              <td><span class="g gC">C+</span></td>
              <td><span class="g gB overall">B+</span></td>
              <td><span class="matchmini">76</span></td>
            </tr>
            <tr
              onclick="toast('Opens the Panama country guide — free, no sign-up needed')"
            >
              <td class="dname">🇵🇦 Panama</td>
              <td><span class="g gB">B</span></td>
              <td><span class="g gB">B</span></td>
              <td><span class="g gA">A</span></td>
              <td><span class="g gC">C+</span></td>
              <td><span class="g gB">B</span></td>
              <td><span class="g gB overall">B</span></td>
              <td><span class="matchmini">72</span></td>
            </tr>
            <tr
              onclick="toast('Opens the Costa Rica country guide — free, no sign-up needed')"
            >
              <td class="dname">🇨🇷 Costa Rica</td>
              <td><span class="g gC">C+</span></td>
              <td><span class="g gB">B+</span></td>
              <td><span class="g gB">B</span></td>
              <td><span class="g gA">A−</span></td>
              <td><span class="g gB">B</span></td>
              <td><span class="g gB overall">B</span></td>
              <td><span class="matchmini">70</span></td>
            </tr>
            <tr
              onclick="toast('Opens the Greece country guide — free, no sign-up needed')"
            >
              <td class="dname">🇬🇷 Greece</td>
              <td><span class="g gB">B+</span></td>
              <td><span class="g gB">B</span></td>
              <td><span class="g gB">B</span></td>
              <td><span class="g gA">A</span></td>
              <td><span class="g gB">B+</span></td>
              <td><span class="g gB overall">B</span></td>
              <td><span class="matchmini">68</span></td>
            </tr>
            <tr
              onclick="toast('Opens the Vietnam country guide — free, no sign-up needed')"
            >
              <td class="dname">🇻🇳 Vietnam</td>
              <td><span class="g gA">A</span></td>
              <td><span class="g gC">C</span></td>
              <td><span class="g gD">D</span></td>
              <td><span class="g gB">B</span></td>
              <td><span class="g gB">B</span></td>
              <td><span class="g gC overall">C+</span></td>
              <td><span class="matchmini">61</span></td>
            </tr>
            <tr
              onclick="toast('Opens the Italy country guide — free, no sign-up needed')"
            >
              <td class="dname">🇮🇹 Italy</td>
              <td><span class="g gC">C</span></td>
              <td><span class="g gA">A−</span></td>
              <td><span class="g gC">C</span></td>
              <td><span class="g gA">A</span></td>
              <td><span class="g gB">B+</span></td>
              <td><span class="g gC overall">C+</span></td>
              <td><span class="matchmini">59</span></td>
            </tr>
          </tbody>
        </table>
      </div>
      <p class="destnote">
        Grades reflect general conditions for retirees and update as rules
        change. <b>Your match</b> is different — it weighs each destination
        against your own budget, lifestyle, and preferences.
      </p>
    </div>

    <!-- ============ DISCOVER ============ -->
    <div class="view active" id="view-discover">
      <div class="kicker">Discover</div>
      <h1 class="pagetitle">Your matches</h1>
      <p class="pagesub">
        Ranked against your preferences. Add any country to your Plan to start
        its journey.
      </p>

      <div class="prefs">
        <span>Your preferences:</span>
        <span class="pref">Budget <b>$2,800/mo</b></span>
        <span class="pref">Climate <b>Warm</b></span>
        <span class="pref">Healthcare <b>High priority</b></span>
        <span class="pref">Target <b>Spring 2028</b></span>
        <span class="editprefs">Edit →</span>
      </div>

      <div class="grid">
        <div class="match">
          <div
            class="banner"
            style="background:linear-gradient(160deg,#2c6e8f,#0e2233);"
          >
            🇵🇹 Portugal<span class="popbadge">★ Popular</span>
          </div>
          <div class="body">
            <div class="scorerow">
              <span class="scorebadge">87</span
              ><span class="scorelabel">Match score<br />Excellent fit</span>
            </div>
            <div class="fitline">
              Fits your budget with room to spare. Strong public–private
              healthcare. Clear D7 visa path for your income profile.
            </div>
            <div class="popcount">
              <b>2,400+</b> people are planning a retirement here right now
            </div>
            <button class="btn added" disabled>✓ In your Plan</button>
            <button class="btn btn-ghost" onclick="openCountry()">
              View journey →
            </button>
          </div>
        </div>
        <div class="match">
          <div
            class="banner"
            style="background:linear-gradient(160deg,#b0782f,#5c3a10);"
          >
            🇹🇭 Thailand<span class="popbadge">★ Popular</span>
          </div>
          <div class="body">
            <div class="scorerow">
              <span class="scorebadge">84</span
              ><span class="scorelabel">Match score<br />Excellent fit</span>
            </div>
            <div class="fitline">
              Lowest cost of living of your top three. World-class private
              hospitals in Bangkok and Chiang Mai. LTR visa suits your savings.
            </div>
            <div class="popcount">
              <b>1,800+</b> people are planning a retirement here right now
            </div>
            <button class="btn added" disabled>✓ In your Plan</button>
            <button
              class="btn btn-ghost"
              onclick="toast('Thailand journey — same layout as Portugal in this mockup')"
            >
              View journey →
            </button>
          </div>
        </div>
        <div class="match">
          <div
            class="banner"
            style="background:linear-gradient(160deg,#8f2c3e,#33101e);"
          >
            🇪🇸 Spain
          </div>
          <div class="body">
            <div class="scorerow">
              <span class="scorebadge">79</span
              ><span class="scorelabel">Match score<br />Strong fit</span>
            </div>
            <div class="fitline">
              Excellent healthcare and lifestyle. Slightly above your budget in
              coastal cities; inland Andalusia fits comfortably.
            </div>
            <button class="btn btn-sand" id="addspain" onclick="addSpain(this)">
              + Add to Plan
            </button>
          </div>
        </div>
        <div class="match">
          <div
            class="banner"
            style="background:linear-gradient(160deg,#2e7d54,#0d2b1c);"
          >
            🇲🇽 Mexico<span class="popbadge">★ Popular</span>
          </div>
          <div class="body">
            <div class="scorerow">
              <span class="scorebadge">76</span
              ><span class="scorelabel">Match score<br />Strong fit</span>
            </div>
            <div class="fitline">
              Well under budget, large expat communities, frequent direct
              flights home. Healthcare quality varies by city — Mérida and
              Querétaro score best.
            </div>
            <div class="popcount">
              <b>2,100+</b> people are planning a retirement here right now
            </div>
            <button class="btn btn-sand" onclick="addSpain(this)">
              + Add to Plan
            </button>
          </div>
        </div>
        <div class="match">
          <div
            class="banner"
            style="background:linear-gradient(160deg,#31708e,#132b3a);"
          >
            🇵🇦 Panama
          </div>
          <div class="body">
            <div class="scorerow">
              <span class="scorebadge">72</span
              ><span class="scorelabel">Match score<br />Good fit</span>
            </div>
            <div class="fitline">
              Pensionado visa is one of the world's most generous. US dollar
              economy simplifies your finances. Hot, humid climate — check
              against your preference.
            </div>
            <button class="btn btn-sand" onclick="addSpain(this)">
              + Add to Plan
            </button>
          </div>
        </div>
        <div class="match">
          <div
            class="banner"
            style="background:linear-gradient(160deg,#6b8e23,#26330a);"
          >
            🇨🇷 Costa Rica
          </div>
          <div class="body">
            <div class="scorerow">
              <span class="scorebadge">70</span
              ><span class="scorelabel">Match score<br />Good fit</span>
            </div>
            <div class="fitline">
              Strong healthcare (Caja system), stable democracy, nature-rich
              lifestyle. Costs have risen — tight against your budget in the
              Central Valley.
            </div>
            <button class="btn btn-sand" onclick="addSpain(this)">
              + Add to Plan
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- ============ MY JOURNEY ============ -->
    <div class="view" id="view-journey">
      <div class="kicker">My Journey</div>
      <h1 class="pagetitle">Your countries</h1>
      <p class="pagesub">
        Everything you've added to your Plan, and what's next across all of
        them.
      </p>

      <div class="whatsnext">
        <h3>⚡ What's next</h3>
        <div class="nextitem" onclick="openCountry()">
          <span class="duechip urgent">Due in 12 days</span>
          <span class="nextcountry">🇵🇹 Portugal</span>
          <span class="nexttask"
            >Gather proof-of-income documents for D7 pre-check</span
          >
        </div>
        <div class="nextitem" onclick="openCountry()">
          <span class="duechip">Due in 24 days</span>
          <span class="nextcountry">🇵🇹 Portugal</span>
          <span class="nexttask"
            >Book scouting trip — flights to Lisbon &amp; Algarve</span
          >
        </div>
        <div
          class="nextitem"
          onclick="toast('Thailand journey — same layout as Portugal in this mockup')"
        >
          <span class="duechip">Due in 31 days</span>
          <span class="nextcountry">🇹🇭 Thailand</span>
          <span class="nexttask"
            >Compare LTR vs O-A retirement visa requirements</span
          >
        </div>
      </div>

      <div class="jcards">
        <div class="jcard" onclick="openCountry()">
          <div class="head">
            <span class="flag">🇵🇹</span>
            <h3>Portugal</h3>
            <span class="stagechip chip-plan" id="ptchip">Plan</span>
          </div>
          <div class="jmeta">
            <span>Match score <b style="color:var(--navy)">87</b></span
            ><span id="ptpct">Plan · 4 of 7 done</span>
          </div>
          <div class="prog"><i id="ptprog" style="width:57%"></i></div>
          <div class="nextline">
            Next: <b>Gather proof-of-income documents</b> · due in 12 days
          </div>
        </div>
        <div
          class="jcard"
          onclick="toast('Thailand journey — same layout as Portugal in this mockup')"
        >
          <div class="head">
            <span class="flag">🇹🇭</span>
            <h3>Thailand</h3>
            <span class="stagechip chip-plan">Plan</span>
          </div>
          <div class="jmeta">
            <span>Match score <b style="color:var(--navy)">84</b></span
            ><span>Plan · 2 of 7 done</span>
          </div>
          <div class="prog"><i style="width:29%"></i></div>
          <div class="nextline">
            Next: <b>Compare LTR vs O-A visa requirements</b> · due in 31 days
          </div>
        </div>
        <button class="addmore" onclick="showView('discover')">
          <span class="plus">+</span>
          <span>Add another country from Discover</span>
        </button>
      </div>
    </div>

    <!-- ============ PORTUGAL DETAIL ============ -->
    <div class="view" id="view-country">
      <span class="backlink" onclick="showView('journey')"
        >← Back to My Journey</span
      >

      <div class="cheader">
        <div class="toprow">
          <div>
            <h1>🇵🇹 Portugal</h1>
            <div class="sub">
              Added to your Plan on 14 July 2026 · Target move: Spring 2028
            </div>
          </div>
          <div class="bigscore">
            <div class="num">87</div>
            <div class="lbl">Match score</div>
          </div>
        </div>
        <div class="fitbars">
          <div class="fitbar">
            <div class="l">Budget fit</div>
            <div class="t"><i style="width:92%"></i></div>
          </div>
          <div class="fitbar">
            <div class="l">Healthcare</div>
            <div class="t"><i style="width:88%"></i></div>
          </div>
          <div class="fitbar">
            <div class="l">Visa path</div>
            <div class="t"><i style="width:85%"></i></div>
          </div>
          <div class="fitbar">
            <div class="l">Climate</div>
            <div class="t"><i style="width:78%"></i></div>
          </div>
          <div class="fitbar">
            <div class="l">Community</div>
            <div class="t"><i style="width:90%"></i></div>
          </div>
        </div>
        <div class="summary">
          <b>Your fit, in short:</b> On your $2,800/month budget, Portugal
          leaves roughly $600 of headroom in the Silver Coast and inland
          Algarve. Your income profile qualifies cleanly for the <b>D7 visa</b>.
          Healthcare is strong — plan on private insurance (~$120/mo at your
          age) until residency unlocks the public system. One thing to watch:
          the tax treatment of your UK pension changed in 2024 — confirm before
          you commit.
        </div>
        <div class="reportrow">
          <button
            class="btn btn-sand"
            onclick="toast('Retireaway Pass — detailed reports for every country, full Move &amp; Settle workflows, and alerts when anything changes. $199/yr.')"
          >
            🎫 Upgrade to Retireaway Pass — $199/yr
          </button>
          <span class="reportnote"
            >Detailed reports for <b>every</b> country · full Move &amp; Settle
            workflows · alerts when rules or deadlines change</span
          >
        </div>
      </div>

      <div class="stagenav">
        <div class="s current" id="sn-plan">
          <span class="n">Plan</span><span class="st">In progress</span>
        </div>
        <div class="s" id="sn-move">
          <span class="n">Move</span><span class="st">Up next</span>
        </div>
        <div class="s" id="sn-settle">
          <span class="n">Settle</span><span class="st">Later</span>
        </div>
      </div>

      <!-- PLAN -->
      <div class="stage open" id="stage-plan">
        <div class="shead" onclick="toggleStage('stage-plan')">
          <h2>Plan</h2>
          <span class="stagecount" id="plancount">4 of 7 done</span
          ><span class="caret">▼</span>
        </div>
        <div class="sbody">
          <div class="task done" data-stage="plan">
            <div class="cb" onclick="toggleTask(this)">✓</div>
            <div class="tmain">
              <div class="ttitle">Set your budget &amp; income picture</div>
              <div class="tsub">
                Monthly budget, income sources, and savings runway — this powers
                your match scores.
              </div>
              <div class="tdue">Completed 14 Jul</div>
            </div>
          </div>

          <div class="task done" data-stage="plan">
            <div class="cb" onclick="toggleTask(this)">✓</div>
            <div class="tmain">
              <div class="ttitle">
                Confirm D7 visa eligibility <span class="crit">Critical</span>
              </div>
              <div class="tsub">
                Passive income requirement: €870/mo minimum. Your profile
                qualifies.
              </div>
              <div class="tdue">Completed 28 Jul</div>
            </div>
          </div>

          <div class="task done" data-stage="plan">
            <div class="cb" onclick="toggleTask(this)">✓</div>
            <div class="tmain">
              <div class="ttitle">Shortlist regions to visit</div>
              <div class="tsub">
                You picked: Silver Coast, Algarve (inland), Cascais.
              </div>
              <div class="tdue">Completed 1 Aug</div>
            </div>
          </div>

          <div class="task done" data-stage="plan">
            <div class="cb" onclick="toggleTask(this)">✓</div>
            <div class="tmain">
              <div class="ttitle">Research healthcare access &amp; costs</div>
              <div class="tsub">
                Private insurance until residency; est. $120/mo at your age.
              </div>
              <div class="tdue">Completed 2 Aug</div>
            </div>
          </div>

          <div class="task" data-stage="plan">
            <div class="cb" onclick="toggleTask(this)"></div>
            <div class="tmain">
              <div class="ttitle">
                Gather proof-of-income documents
                <span class="crit">Critical</span>
              </div>
              <div class="tsub">
                12 months of statements, pension letters, and tax returns for
                the D7 pre-check.
              </div>
              <div class="tdue">Due <b>16 Aug · in 12 days</b></div>
              <div class="partner">
                <span class="pv">Vetted</span>
                <div>
                  <span class="pname">Lisbon Relocation Co.</span>
                  <span class="pdesc">— free D7 document pre-check</span>
                </div>
                <span class="connect">Connect →</span>
              </div>
            </div>
          </div>

          <div class="task" data-stage="plan">
            <div class="cb" onclick="toggleTask(this)"></div>
            <div class="tmain">
              <div class="ttitle">Book scouting trip</div>
              <div class="tsub">
                7–10 days across your shortlisted regions. Best window: Sep–Oct.
              </div>
              <div class="tdue">Due <b>28 Aug · in 24 days</b></div>
              <div class="partner">
                <span class="pv">Vetted</span>
                <div>
                  <span class="pname">Algarve Scouting Tours</span>
                  <span class="pdesc">— guided visits with expat hosts</span>
                </div>
                <span class="connect">Connect →</span>
              </div>
            </div>
          </div>

          <div class="task" data-stage="plan">
            <div class="cb" onclick="toggleTask(this)"></div>
            <div class="tmain">
              <div class="ttitle">
                Ask about UK pension tax treatment
                <span class="custom">Your task</span>
              </div>
              <div class="tsub">
                You added this — check the 2024 NHR changes with a cross-border
                tax adviser.
              </div>
              <div class="tdue">Due <b>20 Sep</b></div>
            </div>
          </div>

          <div class="addtask">
            <input
              type="text"
              id="newtask-plan"
              placeholder="Add your own task to Plan…"
              onkeydown="if(event.key==='Enter')addTask('plan')"
            />
            <button class="btn btn-primary" onclick="addTask('plan')">
              Add
            </button>
          </div>
        </div>
      </div>

      <!-- MILESTONE -->
      <div class="milestone" id="milestone">
        <div class="mtext">
          <h3>Ready to commit to Portugal?</h3>
          <p>
            This is the big one. Declaring your decision moves Portugal to the
            Move stage, unlocks your full relocation journey and vetted
            partners, and pauses your other countries.
          </p>
        </div>
        <button
          class="btn btn-sand"
          style="font-size:15px; padding:13px 22px;"
          onclick="openModal()"
        >
          I've decided — I'm moving to Portugal
        </button>
      </div>

      <!-- MOVE -->
      <div class="stage locked" id="stage-move">
        <div class="shead" onclick="toggleStage('stage-move')">
          <h2>Move</h2>
          <span class="lockchip" id="movelock"
            >🔒 Retireaway Pass — upgrade to unlock</span
          ><span class="caret">▼</span>
        </div>
        <div class="sbody">
          <div class="task" data-stage="move">
            <div class="cb" onclick="toggleTask(this)"></div>
            <div class="tmain">
              <div class="ttitle">
                Submit D7 visa application <span class="crit">Critical</span>
              </div>
              <div class="tsub">
                Via VFS Global in your home country. Processing: ~60–90 days —
                your target date needs submission by November.
              </div>
              <div class="tdue">
                Due <b>15 Nov</b> · computed from your Spring 2028 target
              </div>
              <div class="partner">
                <span class="pv">Vetted</span>
                <div>
                  <span class="pname">Marques Immigration Law</span>
                  <span class="pdesc">— D7 filing, 98% approval rate</span>
                </div>
                <span class="connect">Connect →</span>
              </div>
            </div>
          </div>

          <div class="task" data-stage="move">
            <div class="cb" onclick="toggleTask(this)"></div>
            <div class="tmain">
              <div class="ttitle">Get your NIF (Portuguese tax number)</div>
              <div class="tsub">
                Required before you can rent, open a bank account, or sign
                contracts.
              </div>
              <div class="tdue">Due <b>1 Oct</b></div>
              <div class="partner">
                <span class="pv">Vetted</span>
                <div>
                  <span class="pname">Bordr</span>
                  <span class="pdesc">— remote NIF in 5 days</span>
                </div>
                <span class="connect">Connect →</span>
              </div>
            </div>
          </div>

          <div class="task" data-stage="move">
            <div class="cb" onclick="toggleTask(this)"></div>
            <div class="tmain">
              <div class="ttitle">Open a Portuguese bank account</div>
              <div class="tsub">
                Needed for the D7 application — proof of funds transferred.
              </div>
              <div class="tdue">Due <b>15 Oct</b></div>
            </div>
          </div>

          <div class="task" data-stage="move">
            <div class="cb" onclick="toggleTask(this)"></div>
            <div class="tmain">
              <div class="ttitle">Secure 12-month rental</div>
              <div class="tsub">
                A lease is required for the visa. Don't buy yet — rent first,
                everywhere.
              </div>
              <div class="tdue">Due <b>1 Nov</b></div>
              <div class="partner">
                <span class="pv">Vetted</span>
                <div>
                  <span class="pname">Silver Coast Homes</span>
                  <span class="pdesc">— retiree-friendly long lets</span>
                </div>
                <span class="connect">Connect →</span>
              </div>
            </div>
          </div>

          <div class="task" data-stage="move">
            <div class="cb" onclick="toggleTask(this)"></div>
            <div class="tmain">
              <div class="ttitle">Book international movers</div>
              <div class="tsub">
                Sea freight typically takes 4–8 weeks depending on your home
                country. Quote at least three firms.
              </div>
              <div class="tdue">Due <b>Jan 2028</b></div>
              <div class="partner">
                <span class="pv">Vetted</span>
                <div>
                  <span class="pname">Atlantic Removals</span>
                  <span class="pdesc"
                    >— international door-to-door moves to Portugal</span
                  >
                </div>
                <span class="connect">Connect →</span>
              </div>
            </div>
          </div>

          <div class="task" data-stage="move">
            <div class="cb" onclick="toggleTask(this)"></div>
            <div class="tmain">
              <div class="ttitle">
                Tell your tax authority you're leaving
                <span class="origin">UK add-on</span>
              </div>
              <div class="tsub">
                Added because your home country is the UK: file form P85 with
                HMRC and check your S1 healthcare form eligibility.
              </div>
              <div class="tdue">Due <b>Feb 2028</b></div>
            </div>
          </div>

          <div class="task" data-stage="move">
            <div class="cb" onclick="toggleTask(this)"></div>
            <div class="tmain">
              <div class="ttitle">Arrange health insurance for visa</div>
              <div class="tsub">
                Full coverage required at application; switch plans after
                residency.
              </div>
              <div class="tdue">Due <b>1 Nov</b></div>
            </div>
          </div>

          <div class="addtask">
            <input
              type="text"
              id="newtask-move"
              placeholder="Add your own task to Move…"
              onkeydown="if(event.key==='Enter')addTask('move')"
            />
            <button class="btn btn-primary" onclick="addTask('move')">
              Add
            </button>
          </div>
        </div>
      </div>

      <!-- SETTLE -->
      <div class="stage locked" id="stage-settle">
        <div class="shead" onclick="toggleStage('stage-settle')">
          <h2>Settle</h2>
          <span class="lockchip">Unlocks when you arrive</span
          ><span class="caret">▼</span>
        </div>
        <div class="sbody">
          <div class="task" data-stage="settle">
            <div class="cb" onclick="toggleTask(this)"></div>
            <div class="tmain">
              <div class="ttitle">
                Register with SEF/AIMA for residence permit
                <span class="crit">Critical</span>
              </div>
              <div class="tsub">
                Within your visa's 120-day validity after arrival.
              </div>
              <div class="tdue">Due <b>within 120 days of arrival</b></div>
            </div>
          </div>

          <div class="task" data-stage="settle">
            <div class="cb" onclick="toggleTask(this)"></div>
            <div class="tmain">
              <div class="ttitle">Register with local health centre</div>
              <div class="tsub">
                Unlocks the public SNS system once you're a resident.
              </div>
              <div class="tdue">Month 1–2</div>
            </div>
          </div>

          <div class="task" data-stage="settle">
            <div class="cb" onclick="toggleTask(this)"></div>
            <div class="tmain">
              <div class="ttitle">
                Set up your pension payments abroad
                <span class="origin">UK add-on</span>
              </div>
              <div class="tsub">
                Added because your home country is the UK: notify the state
                pension service of your move and set up international payment.
              </div>
              <div class="tdue">Month 1</div>
            </div>
          </div>

          <div class="task" data-stage="settle">
            <div class="cb" onclick="toggleTask(this)"></div>
            <div class="tmain">
              <div class="ttitle">Exchange your driving licence</div>
              <div class="tsub">Must be done within 90 days of residency.</div>
              <div class="tdue">Due <b>within 90 days of residency</b></div>
            </div>
          </div>

          <div class="task" data-stage="settle">
            <div class="cb" onclick="toggleTask(this)"></div>
            <div class="tmain">
              <div class="ttitle">Join local community &amp; activities</div>
              <div class="tsub">
                Language classes, expat groups, volunteering — settling is
                social, not just admin.
              </div>
              <div class="tdue">Ongoing</div>
              <div class="partner">
                <span class="pv">Vetted</span>
                <div>
                  <span class="pname">Viva Portugal Community</span>
                  <span class="pdesc"
                    >— events &amp; Portuguese classes for newcomers</span
                  >
                </div>
                <span class="connect">Connect →</span>
              </div>
            </div>
          </div>

          <div class="task" data-stage="settle">
            <div class="cb" onclick="toggleTask(this)"></div>
            <div class="tmain">
              <div class="ttitle">3-month check-in: how's it going?</div>
              <div class="tsub">
                Your structured feedback keeps scores honest for the next
                retiree — and flags anything you need help with.
              </div>
              <div class="tdue">3 months after arrival</div>
            </div>
          </div>

          <div class="addtask">
            <input
              type="text"
              id="newtask-settle"
              placeholder="Add your own task to Settle…"
              onkeydown="if(event.key==='Enter')addTask('settle')"
            />
            <button class="btn btn-primary" onclick="addTask('settle')">
              Add
            </button>
          </div>
        </div>
      </div>

      <!-- PARTNERS DIRECTORY -->
      <div class="psection">
        <div class="pshead">
          <h2>Your Portugal partner network</h2>
          <p>
            Every partner is vetted by us and rated by retirees who used them.
            Partners also appear on the exact task they help with.
          </p>
        </div>

        <div class="pgroup">
          <h3>
            <span class="pgflag">🇵🇹</span> In Portugal
            <span class="pgsub">— destination partners</span>
          </h3>
          <div class="pgrid">
            <div class="pcard">
              <div class="pcat">Immigration &amp; visas</div>
              <div class="pcname">Marques Immigration Law</div>
              <div class="pcdesc">
                D7 &amp; residency filings. 98% approval rate.
              </div>
              <div class="pcmeta">
                <span class="stars">★★★★★</span> 4.9 · 210 retirees helped
              </div>
              <div class="pchelps">
                Helps with: <b>Submit D7 visa application</b>
              </div>
              <button
                class="btn btn-primary pcbtn"
                onclick="toast('Opens partner profile — reviews, pricing, and in-app messaging')"
              >
                Connect
              </button>
            </div>
            <div class="pcard">
              <div class="pcat">Relocation &amp; scouting</div>
              <div class="pcname">Lisbon Relocation Co.</div>
              <div class="pcdesc">
                Document pre-checks, scouting trips, settling-in support.
              </div>
              <div class="pcmeta">
                <span class="stars">★★★★★</span> 4.8 · 340 retirees helped
              </div>
              <div class="pchelps">
                Helps with: <b>Proof-of-income documents · Scouting trip</b>
              </div>
              <button
                class="btn btn-primary pcbtn"
                onclick="toast('Opens partner profile — reviews, pricing, and in-app messaging')"
              >
                Connect
              </button>
            </div>
            <div class="pcard">
              <div class="pcat">Housing</div>
              <div class="pcname">Silver Coast Homes</div>
              <div class="pcdesc">
                Retiree-friendly long-term rentals, lease support for visas.
              </div>
              <div class="pcmeta">
                <span class="stars">★★★★☆</span> 4.7 · 150 retirees helped
              </div>
              <div class="pchelps">
                Helps with: <b>Secure 12-month rental</b>
              </div>
              <button
                class="btn btn-primary pcbtn"
                onclick="toast('Opens partner profile — reviews, pricing, and in-app messaging')"
              >
                Connect
              </button>
            </div>
            <div class="pcard">
              <div class="pcat">Healthcare</div>
              <div class="pcname">Luz Saúde Advisory</div>
              <div class="pcdesc">
                Private health insurance &amp; hospital access for new
                residents.
              </div>
              <div class="pcmeta">
                <span class="stars">★★★★★</span> 4.8 · 190 retirees helped
              </div>
              <div class="pchelps">
                Helps with: <b>Arrange health insurance for visa</b>
              </div>
              <button
                class="btn btn-primary pcbtn"
                onclick="toast('Opens partner profile — reviews, pricing, and in-app messaging')"
              >
                Connect
              </button>
            </div>
            <div class="pcard">
              <div class="pcat">Community &amp; settling</div>
              <div class="pcname">Viva Portugal Community</div>
              <div class="pcdesc">
                Portuguese classes, events and groups for newcomers.
              </div>
              <div class="pcmeta">
                <span class="stars">★★★★★</span> 4.9 · 420 members
              </div>
              <div class="pchelps">
                Helps with: <b>Join local community &amp; activities</b>
              </div>
              <button
                class="btn btn-primary pcbtn"
                onclick="toast('Opens partner profile — reviews, pricing, and in-app messaging')"
              >
                Connect
              </button>
            </div>
          </div>
        </div>

        <div class="pgroup">
          <h3>
            <span class="pgflag">🇬🇧</span> At home
            <span class="pgsub"
              >— domestic partners, based on your home country</span
            >
          </h3>
          <div class="pgrid">
            <div class="pcard">
              <div class="pcat">Financial planning</div>
              <div class="pcname">Crossborder Wealth Partners</div>
              <div class="pcdesc">
                Pension drawdown &amp; retirement planning for UK expats.
              </div>
              <div class="pcmeta">
                <span class="stars">★★★★★</span> 4.9 · 175 retirees helped
              </div>
              <div class="pchelps">
                Helps with: <b>Pension payments abroad · Budget planning</b>
              </div>
              <button
                class="btn btn-primary pcbtn"
                onclick="toast('Opens partner profile — reviews, pricing, and in-app messaging')"
              >
                Connect
              </button>
            </div>
            <div class="pcard">
              <div class="pcat">Tax</div>
              <div class="pcname">Anglo-Iberia Tax Advisers</div>
              <div class="pcdesc">
                UK–Portugal cross-border tax, P85 &amp; treaty relief.
              </div>
              <div class="pcmeta">
                <span class="stars">★★★★☆</span> 4.7 · 120 retirees helped
              </div>
              <div class="pchelps">
                Helps with:
                <b
                  >Tell your tax authority you're leaving · Pension tax
                  treatment</b
                >
              </div>
              <button
                class="btn btn-primary pcbtn"
                onclick="toast('Opens partner profile — reviews, pricing, and in-app messaging')"
              >
                Connect
              </button>
            </div>
            <div class="pcard">
              <div class="pcat">Removals</div>
              <div class="pcname">Atlantic Removals</div>
              <div class="pcdesc">
                Door-to-door international moves to Portugal.
              </div>
              <div class="pcmeta">
                <span class="stars">★★★★★</span> 4.8 · 260 moves completed
              </div>
              <div class="pchelps">
                Helps with: <b>Book international movers</b>
              </div>
              <button
                class="btn btn-primary pcbtn"
                onclick="toast('Opens partner profile — reviews, pricing, and in-app messaging')"
              >
                Connect
              </button>
            </div>
            <div class="pcard">
              <div class="pcat">Currency</div>
              <div class="pcname">SterlingBridge FX</div>
              <div class="pcdesc">
                Regular pension transfers &amp; large one-off exchanges.
              </div>
              <div class="pcmeta">
                <span class="stars">★★★★★</span> 4.8 · 300 retirees helped
              </div>
              <div class="pchelps">
                Helps with:
                <b>Open a Portuguese bank account · Pension payments</b>
              </div>
              <button
                class="btn btn-primary pcbtn"
                onclick="toast('Opens partner profile — reviews, pricing, and in-app messaging')"
              >
                Connect
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- ============ MODAL ============ -->
    <div class="overlay" id="overlay">
      <div class="modal">
        <h2>Portugal — it's happening 🎉</h2>
        <p>
          Big moment. Before we move you to the <b>Move</b> stage, a quick
          honesty check on your Plan:
        </p>
        <div class="warnbox">
          <h4>⚠ CRITICAL — WORTH FINISHING FIRST</h4>
          <li>
            Gather proof-of-income documents (due in 12 days) — your visa
            application depends on these.
          </li>
        </div>
        <div class="rollbox">
          <h4>WILL ROLL FORWARD INTO MOVE</h4>
          <li>Book scouting trip</li>
          <li>Ask about UK pension tax treatment</li>
        </div>
        <p style="font-size:13.5px; color:var(--muted);">
          Nothing blocks you — open tasks carry forward with their deadlines.
          Thailand will be paused (not deleted) so you can return to it anytime.
        </p>
        <div
          style="border:1px solid #eadfc0; background:#faf3e0; border-radius:10px; padding:14px 16px; margin-bottom:20px;"
        >
          <div
            style="font-size:14px; font-weight:700; color:var(--navy); margin-bottom:4px;"
          >
            Retireaway Pass — $199/year
          </div>
          <div style="font-size:13px; color:#6b6350; line-height:1.55;">
            Everything from decision to settled: detailed reports for every
            country, your full Move &amp; Settle checklists with computed
            deadlines, document vault, and alerts whenever rules or deadlines
            change. One membership — no second gate when you arrive.
          </div>
        </div>
        <div class="modalbtns">
          <button class="btn btn-ghost" onclick="closeModal()">Not yet</button>
          <button class="btn btn-primary" onclick="commit()">
            Get the Pass &amp; start my Move
          </button>
        </div>
      </div>
    </div>

    <div class="toast" id="toast"></div>

    <script>
      function showView(v) {
        document
          .querySelectorAll(".view")
          .forEach((x) => x.classList.remove("active"));
        document.getElementById("view-" + v).classList.add("active");
        document
          .getElementById("nav-destinations")
          .classList.toggle("active", v === "destinations");
        document
          .getElementById("nav-discover")
          .classList.toggle("active", v === "discover");
        document
          .getElementById("nav-journey")
          .classList.toggle("active", v === "journey" || v === "country");
        window.scrollTo(0, 0);
      }
      function openCountry() {
        showView("country");
      }

      function toggleStage(id) {
        document.getElementById(id).classList.toggle("open");
      }

      function toggleTask(cb) {
        const t = cb.parentElement;
        t.classList.toggle("done");
        cb.textContent = t.classList.contains("done") ? "✓" : "";
        updateCounts();
      }

      function updateCounts() {
        const planTasks = document.querySelectorAll("#stage-plan .task");
        const done = document.querySelectorAll("#stage-plan .task.done").length;
        document.getElementById("plancount").textContent =
          done + " of " + planTasks.length + " done";
        const pct = Math.round((done / planTasks.length) * 100);
        document.getElementById("ptprog").style.width = pct + "%";
        document.getElementById("ptpct").textContent =
          "Plan · " + done + " of " + planTasks.length + " done";
      }

      function addTask(stage) {
        const input = document.getElementById("newtask-" + stage);
        const val = input.value.trim();
        if (!val) return;
        const stageEl = document.getElementById("stage-" + stage);
        const addRow = stageEl.querySelector(".addtask");
        const div = document.createElement("div");
        div.className = "task";
        div.setAttribute("data-stage", stage);
        div.innerHTML =
          '<div class="cb" onclick="toggleTask(this)"></div><div class="tmain"><div class="ttitle">' +
          val.replace(/</g, "&lt;") +
          ' <span class="custom">Your task</span></div><div class="tdue">No date yet — <span style="color:var(--plan);cursor:pointer;">set a deadline</span></div></div>';
        addRow.parentElement.insertBefore(div, addRow);
        input.value = "";
        updateCounts();
        toast(
          "Task added — it will show up in <b>What's next</b> once it has a deadline",
        );
      }

      function openModal() {
        document.getElementById("overlay").classList.add("show");
      }
      function closeModal() {
        document.getElementById("overlay").classList.remove("show");
      }

      function commit() {
        closeModal();
        // stage nav
        const sp = document.getElementById("sn-plan");
        sp.classList.remove("current");
        sp.classList.add("done");
        sp.querySelector(".st").textContent = "Done ✓";
        const sm = document.getElementById("sn-move");
        sm.classList.add("current");
        sm.querySelector(".st").textContent = "In progress";
        // stages
        document.getElementById("stage-plan").classList.remove("open");
        const mv = document.getElementById("stage-move");
        mv.classList.remove("locked");
        mv.classList.add("open");
        document.getElementById("movelock").textContent = "In progress";
        document.getElementById("movelock").style.background = "#f7ecdc";
        document.getElementById("movelock").style.color = "var(--move)";
        // milestone becomes arrival milestone
        document.getElementById("milestone").innerHTML =
          '<div class="mtext"><h3>You\'re in the Move stage 🧭</h3>' +
          "<p>Your vetted partner network is unlocked. When you land in Portugal, declare it here to open your Settle journey.</p></div>" +
          '<button class="btn btn-sand" style="font-size:15px;padding:13px 22px;" onclick="toast(\'Arrival declared — Settle unlocks (next chapter of this mockup)\')">I\'ve arrived in Portugal</button>';
        // journey card
        const chip = document.getElementById("ptchip");
        chip.textContent = "Move";
        chip.className = "stagechip chip-move";
        document.getElementById("ptpct").textContent = "Move · 0 of 6 done";
        document.getElementById("ptprog").style.width = "4%";
        window.scrollTo({
          top: document.getElementById("stage-move").offsetTop - 140,
          behavior: "smooth",
        });
        toast(
          "🎉 Portugal moved to <b>Move</b> — open Plan tasks rolled forward, Thailand paused",
        );
      }

      function addSpain(btn) {
        btn.className = "btn added";
        btn.disabled = true;
        btn.textContent = "✓ In your Plan";
        const c = document.getElementById("journeycount");
        c.textContent = parseInt(c.textContent) + 1;
        toast("Added to your Plan — its journey starts in <b>My Journey</b>");
      }

      let toastTimer;
      function toast(msg) {
        const t = document.getElementById("toast");
        t.innerHTML = msg;
        t.classList.add("show");
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => t.classList.remove("show"), 3200);
      }
    </script>
  </body>
</html>
```
