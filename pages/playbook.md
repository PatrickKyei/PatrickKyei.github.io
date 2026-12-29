---
layout: Default
title: The Value Creator Playbook
permalink: /playbook
---

<style>
  .playbook-hero {
    box-sizing: border-box;
    min-height: 100vh;
    padding: 48px 24px;
    background: #000;
    color: #fff;
    display: flex;
    align-items: center;
  }

  .playbook-hero *,
  .playbook-hero *::before,
  .playbook-hero *::after {
    box-sizing: inherit;
  }

  .playbook-hero__inner {
    width: 100%;
    max-width: 1280px;
    margin: 0 auto;
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    align-items: center;
    gap: clamp(32px, 6vw, 96px);
  }

  .playbook-hero__eyebrow {
    margin: 0 0 16px;
    color: #d3d3d3;
    font-size: 0.9rem;
    font-weight: 600;
    letter-spacing: 0.12em;
  }

  .playbook-hero__title {
    margin: 0 0 20px;
    color: #fff;
    font-size: clamp(2.25rem, 4vw, 3.5rem);
    font-weight: 800;
    line-height: 1.15;
    text-transform: uppercase;
  }

  .playbook-hero__description {
    margin: 0 0 28px;
    color: #f2f2f2;
    font-size: clamp(1.05rem, 1.5vw, 1.25rem);
    line-height: 1.5;
  }

  .playbook-hero a.playbook-hero__button {
    display: inline-block;
    padding: 18px 30px;
    background: #d8b653;
    color: #fff;
    font-size: 1rem;
    font-weight: 800;
    line-height: 1.2;
    text-align: center;
    text-decoration: none;
    text-transform: uppercase;
  }

  .playbook-hero__button:hover,
  .playbook-hero__button:focus-visible {
    background: #c8a342;
    color: #fff;
  }

  .playbook-hero__note {
    margin: 12px 0 0;
    color: #c9c9c9;
    font-size: 0.8rem;
  }

  .playbook-hero__cover {
    width: 100%;
    max-width: 620px;
    margin: 0 auto;
  }

  .playbook-hero__cover img {
    display: block;
    width: 100%;
    height: auto;
  }

  @media (max-width: 760px) {
    .playbook-hero {
      min-height: 100vh;
      padding: 48px 20px;
    }

    .playbook-hero__inner {
      grid-template-columns: minmax(0, 1fr);
      gap: 32px;
    }

    .playbook-hero__cover {
      max-width: 420px;
    }
  }
</style>

<main class="playbook-hero">
  <div class="playbook-hero__inner">
    <div>
      <p class="playbook-hero__eyebrow">VALUE CREATOR WRITING PLAYBOOK</p>
      <h1 class="playbook-hero__title">Transform Your Writing &amp; Build A Profitable Brand</h1>
      <p class="playbook-hero__description">
        Most people post randomly online and wonder why nobody listens to them.
        <em>Writing is a tool to build trust at scale.</em> Inside this playbook, you'll learn the foundations of digital writing, what hooks in the reader and keeps people coming for more.
      </p>
      <a href="https://selar.com/beginner-playbook" class="playbook-hero__button">Get The Playbook</a>
      <p class="playbook-hero__note">Creators Writing Companion</p>
    </div>

    <figure class="playbook-hero__cover">
      <img src="/assets/img/value-playbook.png" alt="Value Creator Playbook" fetchpriority="high" />
    </figure>
  </div>
</main>
