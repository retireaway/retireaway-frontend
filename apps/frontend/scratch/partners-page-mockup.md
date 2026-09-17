```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Retireaway — For Partners</title>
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
        --accent: #c77b1e;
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
      }
      h1,
      h2,
      h3 {
        font-family: Georgia, "Times New Roman", serif;
      }

      /* nav */
      .topbar {
        background: var(--navy);
        color: #fff;
        display: flex;
        align-items: center;
        padding: 0 40px;
        height: 64px;
      }
      .logo {
        font-family: Georgia, serif;
        font-size: 21px;
        letter-spacing: 0.5px;
      }
      .logo a {
        color: #fff;
        text-decoration: none;
      }
      .logo span {
        color: var(--sand);
      }
      .navlinks {
        margin-left: auto;
        display: flex;
        gap: 28px;
        align-items: center;
        font-size: 14.5px;
      }
      .navlinks a {
        color: #b9c5cf;
        text-decoration: none;
      }
      .navlinks a:hover {
        color: #fff;
      }
      .navlinks a.active {
        color: var(--sand);
      }
      .btn {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 8px;
        border: none;
        border-radius: 10px;
        padding: 12px 22px;
        font-size: 15px;
        cursor: pointer;
        font-weight: 600;
        text-decoration: none;
      }
      .btn-sand {
        background: var(--sand);
        color: var(--navy);
      }
      .btn-sand:hover {
        background: var(--sand-dark);
      }
      .btn-outline {
        background: none;
        border: 1px solid rgba(255, 255, 255, 0.35);
        color: #fff;
        padding: 11px 21px;
      }
      .btn-outline:hover {
        border-color: var(--sand);
        color: var(--sand);
      }

      /* hero */
      .hero {
        background: linear-gradient(
          150deg,
          var(--navy) 0%,
          var(--navy2) 70%,
          #1d4260 100%
        );
        color: #fff;
        padding: 84px 24px 92px;
        text-align: center;
        position: relative;
        overflow: hidden;
      }
      .hero::after {
        content: "";
        position: absolute;
        bottom: -120px;
        left: 50%;
        transform: translateX(-50%);
        width: 1200px;
        height: 240px;
        background: radial-gradient(
          ellipse at center,
          rgba(232, 200, 126, 0.14),
          transparent 65%
        );
      }
      .eyebrow {
        font-family: Georgia, "Times New Roman", serif;
        font-size: clamp(34px, 5vw, 56px);
        line-height: 1.12;
        color: #fff;
        margin-bottom: 22px;
        font-weight: 400;
      }
      .eyebrow em {
        font-style: normal;
        color: var(--sand);
      }
      .hero p.sub {
        font-size: clamp(17px, 2vw, 21px);
        line-height: 1.55;
        max-width: 740px;
        margin: 0 auto 36px;
        color: #c9d4dd;
      }
      .cta {
        display: flex;
        gap: 16px;
        justify-content: center;
        position: relative;
        z-index: 1;
      }
      .cta .btn-sand {
        font-size: 16.5px;
        padding: 15px 30px;
      }
      .trust {
        margin-top: 24px;
        font-size: 13px;
        color: #8fa2b2;
      }

      /* steps */
      .steps {
        max-width: 1120px;
        margin: -48px auto 0;
        padding: 0 24px 70px;
        position: relative;
        z-index: 2;
      }
      .steps h2 {
        text-align: center;
        font-size: 30px;
        color: var(--navy);
        font-weight: 400;
        margin: 70px 0 34px;
      }
      .stepgrid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
        gap: 20px;
      }
      .stepcard {
        background: var(--card);
        border: 1px solid var(--line);
        border-radius: 16px;
        padding: 28px 24px;
        box-shadow: 0 10px 34px rgba(14, 34, 51, 0.09);
        position: relative;
      }
      .stepcard .num {
        position: absolute;
        top: 22px;
        right: 22px;
        font-family: Georgia, serif;
        font-size: 36px;
        color: var(--line);
        line-height: 1;
      }
      .stepcard h3 {
        font-size: 19px;
        color: var(--navy);
        margin-bottom: 10px;
        padding-right: 34px;
      }
      .stepcard p {
        font-size: 14px;
        line-height: 1.65;
        color: #5a6875;
      }
      @media (min-width: 1060px) {
        .stepgrid {
          grid-template-columns: repeat(4, 1fr);
        }
      }

      /* why */
      .why {
        max-width: 900px;
        margin: 0 auto;
        padding: 0 24px 80px;
      }
      .why h2 {
        text-align: center;
        font-size: 30px;
        color: var(--navy);
        font-weight: 400;
        margin-bottom: 34px;
      }
      .whycard {
        background: var(--card);
        border: 1px solid var(--line);
        border-radius: 16px;
        padding: 24px 26px;
        margin-bottom: 16px;
        display: flex;
        gap: 18px;
        align-items: flex-start;
      }
      .whyicon {
        font-size: 24px;
        line-height: 1;
        margin-top: 3px;
      }
      .whycard h3 {
        font-size: 18px;
        color: var(--navy);
        margin-bottom: 6px;
      }
      .whycard p {
        font-size: 14.5px;
        line-height: 1.65;
        color: #5a6875;
      }

      /* closing */
      .closing {
        text-align: center;
        padding: 0 24px 80px;
      }
      .closing h2 {
        font-size: 26px;
        color: var(--navy);
        margin-bottom: 12px;
        font-weight: 400;
      }
      .closing p {
        color: var(--muted);
        font-size: 15px;
        margin-bottom: 26px;
      }
    </style>
  </head>
  <body>
    <div class="topbar">
      <div class="logo">
        <a href="Retireaway-landing-hero.html">Retire<span>away</span></a>
      </div>
      <div class="navlinks">
        <a href="Retireaway-landing-hero.html">Home</a>
        <a href="Retireaway-landing-hero.html#how">How it works</a>
        <a href="Retireaway-partners.html" class="active">For partners</a>
        <a href="Retireaway-advisers.html">For advisers</a>
        <a class="btn btn-outline" href="#">Log in</a>
      </div>
    </div>

    <section class="hero">
      <div class="eyebrow">Grow with <em>Retireaway.</em></div>
      <p class="sub">
        Meet retirees at the exact moment they need your service. Retireaway
        connects you with people actively planning their move abroad, so you get
        better visibility, more qualified leads, and a stronger way to support
        your clients.
      </p>
      <div class="cta">
        <a class="btn btn-sand" href="#">Apply to become a partner</a>
      </div>
      <div class="trust">List free · Reach retirees at the right time</div>
    </section>

    <section class="steps">
      <h2>How it works</h2>
      <div class="stepgrid">
        <div class="stepcard">
          <div class="num">1</div>
          <h3>Join the network</h3>
          <p>
            Apply to become a Retireaway partner and tell us what you do, where
            you operate, and which part of the journey you support.
          </p>
        </div>
        <div class="stepcard">
          <div class="num">2</div>
          <h3>Get matched at the right moment</h3>
          <p>
            When a retiree reaches the task you solve, your service appears
            exactly where it's needed.
          </p>
        </div>
        <div class="stepcard">
          <div class="num">3</div>
          <h3>Receive qualified leads</h3>
          <p>
            Members already have a plan, timeline, and defined need — so
            conversations start with context, not cold outreach.
          </p>
        </div>
        <div class="stepcard">
          <div class="num">4</div>
          <h3>Support clients more fully</h3>
          <p>
            Work as part of a wider retirement abroad ecosystem, helping clients
            not only with your service, but with what comes next too.
          </p>
        </div>
      </div>
    </section>

    <section class="why">
      <h2>Why partners join Retireaway</h2>
      <div class="whycard">
        <div class="whyicon">👁️</div>
        <div>
          <h3>More visibility</h3>
          <p>
            Show up at the exact point your service becomes relevant, instead of
            being buried in a generic directory.
          </p>
        </div>
      </div>
      <div class="whycard">
        <div class="whyicon">🎯</div>
        <div>
          <h3>More qualified leads</h3>
          <p>
            Connect with retirees who already have a timeline, a plan, and a
            clear reason to engage.
          </p>
        </div>
      </div>
      <div class="whycard">
        <div class="whyicon">🤝</div>
        <div>
          <h3>More comprehensive support for your clients</h3>
          <p>
            Be part of a trusted network that helps clients across the full
            journey, not just one isolated task.
          </p>
        </div>
      </div>
    </section>

    <section class="closing">
      <h2>Be there when it matters most.</h2>
      <p>Join the Retireaway partner network today.</p>
      <a class="btn btn-sand" href="#">Apply to become a partner</a>
    </section>
  </body>
</html>
```
