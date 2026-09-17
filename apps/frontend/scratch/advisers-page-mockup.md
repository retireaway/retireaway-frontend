```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Retireaway — For Advisers</title>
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
        font-size: clamp(32px, 4.6vw, 52px);
        line-height: 1.16;
        color: #fff;
        margin: 0 auto 22px;
        max-width: 900px;
        font-weight: 400;
      }
      .eyebrow em {
        font-style: normal;
        color: var(--sand);
      }
      .hero p.sub {
        font-size: clamp(17px, 2vw, 21px);
        line-height: 1.55;
        max-width: 760px;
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
        <a href="Retireaway-partners.html">For partners</a>
        <a href="Retireaway-advisers.html" class="active">For advisers</a>
        <a class="btn btn-outline" href="#">Log in</a>
      </div>
    </div>

    <section class="hero">
      <div class="eyebrow">
        Your client's move happens <em>between your meetings.</em>
      </div>
      <p class="sub">
        Retireaway brings your client's retirement abroad journey into one place
        — so you can see what's changing, stay informed on country changes that
        affect finances and feasibility, and advise with better context.
      </p>
      <div class="cta">
        <a class="btn btn-sand" href="#">Request adviser access</a>
      </div>
      <div class="trust">Client-invited only · Visibility with permission</div>
    </section>

    <section class="steps">
      <h2>How it works</h2>
      <div class="stepgrid">
        <div class="stepcard">
          <div class="num">1</div>
          <h3>Get invited</h3>
          <p>
            Your client invites you into their Retireaway journey, so you can
            support them as their retirement abroad plans take shape.
          </p>
        </div>
        <div class="stepcard">
          <div class="num">2</div>
          <h3>See their progress</h3>
          <p>
            Track what's planned, what's stalled, and what's coming next across
            visas, finances, healthcare, property, and relocation.
          </p>
        </div>
        <div class="stepcard">
          <div class="num">3</div>
          <h3>Stay ahead of key changes</h3>
          <p>
            Get visibility into country changes that may affect retirement
            feasibility, tax exposure, pension decisions, or financial planning.
          </p>
        </div>
        <div class="stepcard">
          <div class="num">4</div>
          <h3>Advise with better context</h3>
          <p>
            Walk into every conversation already informed, so your advice is
            more relevant, timely, and valuable.
          </p>
        </div>
      </div>
    </section>

    <section class="why">
      <h2>Why advisers use Retireaway</h2>
      <div class="whycard">
        <div class="whyicon">📍</div>
        <div>
          <h3>See where they are</h3>
          <p>
            Know what your client has planned, what's in progress, and what
            decisions are coming up next.
          </p>
        </div>
      </div>
      <div class="whycard">
        <div class="whyicon">⏱️</div>
        <div>
          <h3>Act before it's decided</h3>
          <p>
            Spot key moments early, from pension moves to tax events to country
            decisions, while there's still time to advise.
          </p>
        </div>
      </div>
      <div class="whycard">
        <div class="whyicon">🌍</div>
        <div>
          <h3>Stay ahead of country changes</h3>
          <p>
            Keep track of policy, tax, cost-of-living, and retirement
            feasibility changes that could impact your clients' plans.
          </p>
        </div>
      </div>
      <div class="whycard">
        <div class="whyicon">🧭</div>
        <div>
          <h3>Advise with full context</h3>
          <p>
            Combine what's happening in your client's journey with what's
            changing in their target country, so you can serve them better.
          </p>
        </div>
      </div>
    </section>

    <section class="closing">
      <h2>Advise with the full picture.</h2>
      <p>Support your clients through every stage of their move abroad.</p>
      <a class="btn btn-sand" href="#">Request adviser access</a>
    </section>
  </body>
</html>
```
