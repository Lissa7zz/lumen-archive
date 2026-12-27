export function createHomepageMarkup({
  featuredArtwork,
  works,
  eras
}) {
  const preferredWorks = [
    "birth-of-venus",
    "night-watch",
    "earthrise"
  ];
  const collectionWorks = preferredWorks
    .map((id) => works.find((work) => work.id === id))
    .filter(Boolean);

  return `
    <main id="top" class="home-main">
      <section class="home-hero" aria-labelledby="home-hero-title">
        <div class="home-hero__media">
          <img
            src="artworks/night-watch-1600.webp"
            srcset="artworks/night-watch-1600.webp 1600w, artworks/night-watch-3200.webp 3200w"
            sizes="100vw"
            alt="伦勃朗《夜巡》局部"
            fetchpriority="high"
            data-hero-image
          />
          <span class="home-hero__veil"></span>
        </div>
        <div class="home-hero__marker">
          <span>Open visual archive</span>
          <span>1434 — 1997</span>
        </div>
        <div class="home-hero__content">
          <p class="home-eyebrow">艺术 · 摄影 · 时间 · 故事</p>
          <h1 id="home-hero-title">
            <span>光迹</span>
            <em>Lumen Archive</em>
          </h1>
          <p class="home-hero__intro">
            一份开放的视觉与故事档案。沿着时间观看作品，
            沿着地图进入传说，再走进完整文本。
          </p>
          <div class="home-hero__actions">
            <a class="home-button home-button--light" href="#collection">
              探索档案
              <i data-lucide="arrow-down" aria-hidden="true"></i>
            </a>
            <button
              class="home-button home-button--ghost"
              type="button"
              data-open-work="${featuredArtwork.id}"
            >
              打开本期焦点
              <i data-lucide="arrow-right" aria-hidden="true"></i>
            </button>
          </div>
        </div>
        <dl class="home-hero__stats">
          <div><dt>作品</dt><dd data-catalog-total>322</dd></div>
          <div><dt>时间跨度</dt><dd><span data-catalog-year-span>563</span> 年</dd></div>
          <div><dt>世界异闻</dt><dd><span data-legend-total>100</span> 则</dd></div>
        </dl>
        <a class="home-hero__scroll" href="#manifesto">
          <span>向下翻阅</span>
          <i data-lucide="arrow-down" aria-hidden="true"></i>
        </a>
      </section>

      <section class="home-manifesto" id="manifesto" aria-labelledby="home-manifesto-title">
        <div class="home-manifesto__lead">
          <p class="home-eyebrow">What is Lumen Archive</p>
          <h2 id="home-manifesto-title">不是一座网上画廊。</h2>
        </div>
        <div class="home-manifesto__copy">
          <p>
            它是一份可以横跨时间、地点和故事的开放档案。作品保留来源，
            传说保留坐标，完整故事保留语言，让每一次浏览都能继续往深处走。
          </p>
          <p>
            从 1434 年的尼德兰，到行星尺度上的蓝色地球；从日本神话到非洲水灵，
            不同媒介与记忆在这里拥有同一个入口。
          </p>
        </div>
        <div class="home-manifesto__axiom" aria-hidden="true">
          <span>Time</span>
          <i></i>
          <span>Place</span>
          <i></i>
          <span>Memory</span>
        </div>
      </section>

      <section class="home-collection" id="collection" aria-labelledby="home-collection-title">
        <header class="home-chapter-heading">
          <span class="home-chapter-number">01</span>
          <div>
            <p class="home-eyebrow">Collection / 作品典藏</p>
            <h2 id="home-collection-title">先看作品，<br />再选择凝视的方式。</h2>
          </div>
          <div class="home-chapter-heading__copy">
            <p>
              从绘画、版画到摄影，完整收录 322 件跨文化视觉作品。
              点击任一图像，可在高清查看器中放大细节、阅读背景与授权来源。
            </p>
            <a class="home-link" href="archive.html">
              浏览完整典藏
              <i data-lucide="arrow-right" aria-hidden="true"></i>
            </a>
          </div>
        </header>

        <div class="home-work-grid">
          ${collectionWorks
            .map(
              (work, index) => `
                <button
                  class="home-work home-work--${index + 1}"
                  type="button"
                  data-open-work="${work.id}"
                  aria-label="打开《${work.titleZh}》查看器"
                >
                  <img
                    src="artworks/${work.slug}-1600.webp"
                    alt="${work.titleZh}，${work.artist}，${work.displayDate}"
                    loading="${index === 0 ? "eager" : "lazy"}"
                  />
                  <span class="home-work__caption">
                    <small>${work.displayDate} · ${work.origin}</small>
                    <strong>${work.titleZh}</strong>
                    <span>${work.artist}</span>
                  </span>
                  <i data-lucide="expand" aria-hidden="true"></i>
                </button>
              `
            )
            .join("")}
        </div>

        <aside class="home-collection__note">
          <span>Open access</span>
          <p>作品图像、来源链接与许可信息逐项保存，可以看见经典如何抵达今天。</p>
        </aside>

        <div class="home-legacy-data" aria-hidden="true" hidden>
          <div data-gallery></div>
          <p data-result-count></p>
          <div data-empty-state hidden></div>
        </div>
      </section>

      <section class="home-time" id="timeline" aria-labelledby="home-time-title">
        <div class="home-time__media" aria-hidden="true">
          <img src="artworks/blue-marble-1972-1600.webp" alt="" loading="lazy" />
          <span></span>
        </div>
        <div class="home-time__content">
          <span class="home-chapter-number">02</span>
          <p class="home-eyebrow">Chronology / 时间轴</p>
          <h2 id="home-time-title">563 年，<br />成为一条可以走进去的时间。</h2>
          <p>
            从文艺复兴到太空时代，以五个阶段完整展开作品之间的关系。
            这页不会把历史压成一条线，而是让不同地区的图像在年代中彼此照见。
          </p>
          <a class="home-button home-button--light" href="timeline.html">
            进入完整时间轴
            <i data-lucide="arrow-right" aria-hidden="true"></i>
          </a>
        </div>
        <ol class="home-time__eras">
          ${eras
            .map(
              (era) => `
                <li>
                  <span>${era.numeral}</span>
                  <strong>${era.title}</strong>
                  <small>${era.range}</small>
                </li>
              `
            )
            .join("")}
        </ol>
      </section>

      <section class="home-stories" id="legends" aria-labelledby="home-stories-title">
        <div class="home-stories__copy">
          <span class="home-chapter-number">03</span>
          <p class="home-eyebrow">Story Atlas / 世界异闻</p>
          <h2 id="home-stories-title">把传说放回地图，<br />把全文留给阅读。</h2>
          <p>
            世界地图按地域汇总全球 100 则故事。
            可缩放、搜索和组合筛选；从地点进入摘要，再打开独立长文页阅读完整重述。
          </p>
          <ul class="home-story-facts">
            <li><span data-legend-total>100</span><p>则神话、民间怪谈与都市传说</p></li>
            <li><span data-legend-country-count>39</span><p>个国家与地区，可聚合缩放</p></li>
            <li><span>1</span><p>个独立全文库，按故事单独载入</p></li>
          </ul>
          <div class="home-stories__actions">
            <a class="home-button home-button--dark" href="legends.html">
              打开异闻地图
              <i data-lucide="arrow-right" aria-hidden="true"></i>
            </a>
            <a class="home-link" href="story.html?id=amaterasu">
              进入全文库
              <i data-lucide="arrow-right" aria-hidden="true"></i>
            </a>
          </div>
        </div>

        <a class="home-stories__visual" href="legends.html" aria-label="打开世界异闻地图">
          <svg viewBox="0 0 900 650" aria-hidden="true">
            <g class="home-map__grid">
              <path d="M0 130H900M0 260H900M0 390H900M0 520H900"></path>
              <path d="M150 0V650M300 0V650M450 0V650M600 0V650M750 0V650"></path>
            </g>
            <g class="home-map__land">
              <path d="M34 148 79 90 154 69 210 99 247 138 223 177 174 192 156 245 121 235 99 200 67 189Z"></path>
              <path d="M132 276 176 254 203 282 191 337 202 401 172 442 146 402 131 340Z"></path>
              <path d="M265 116 357 78 463 82 546 110 634 97 710 128 782 166 849 165 884 197 847 221 783 228 720 263 659 246 614 273 566 253 510 230 472 258 426 237 385 212 339 216 296 181 263 156Z"></path>
              <path d="M351 282 408 256 460 290 485 365 464 434 431 496 397 467 374 401 340 342Z"></path>
              <path d="M744 398 801 371 857 399 881 446 851 486 789 501 743 466Z"></path>
            </g>
            <path class="home-map__route" d="M170 444 Q434 267 708 324 T817 278"></path>
            <path class="home-map__route" d="M235 338 Q420 225 820 210"></path>
            <g class="home-map__focus" transform="translate(790 214)">
              <circle cx="0" cy="0" r="45"></circle>
              <circle cx="0" cy="0" r="5"></circle>
            </g>
            <g class="home-map__points">
              <circle cx="184" cy="187" r="5"></circle>
              <circle cx="198" cy="206" r="5"></circle>
              <circle cx="568" cy="385" r="5"></circle>
              <circle cx="607" cy="357" r="5"></circle>
              <circle cx="691" cy="451" r="5"></circle>
              <circle cx="789" cy="228" r="5"></circle>
            </g>
            <text x="36" y="605" class="home-map__label">WORLD FOLKLORE INDEX</text>
            <text x="770" y="169" class="home-map__label">EAST ASIA</text>
          </svg>
          <span class="home-stories__count"><span data-legend-total>100</span><small>完整故事</small></span>
          <span class="home-stories__open">
            查看世界异闻
            <i data-lucide="arrow-right" aria-hidden="true"></i>
          </span>
        </a>
      </section>

      <section class="home-open" id="about" aria-labelledby="home-open-title">
        <div>
          <p class="home-eyebrow">Open by design</p>
          <h2 id="home-open-title">开放，是这份档案保存记忆的方式。</h2>
        </div>
        <div class="home-open__copy">
          <p>
            代码与策展文字使用 MIT 许可开放；作品图像分别遵循公共领域或 Creative
            Commons 授权。每个条目都保留来源，每一处地图都能继续扩展。
          </p>
          <a
            class="home-link"
            href="https://github.com/Lissa7zz/lumen-archive"
            target="_blank"
            rel="noreferrer"
          >
            在 GitHub 查看项目
            <i data-lucide="arrow-right" aria-hidden="true"></i>
          </a>
        </div>
        <span class="home-open__mark" aria-hidden="true">L/A</span>
      </section>
    </main>
  `;
}
