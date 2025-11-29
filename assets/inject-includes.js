(function() {
  function headerTemplate() {
    return `
<header class="site-header">
  <div class="site-header-inner">
    <div class="header-logo">
      <a href="index.html">
        <img src="assets/logo.png" alt="Rokomari Promo logo" />
        <span>Rokomari Promo Hub</span>
      </a>
    </div>
    <div class="search-wrapper">
      <div class="search-input-wrapper">
        <input id="site-search" type="search" placeholder="ক্যাটাগরি, বই বা লেখকের নাম খুঁজুন..." autocomplete="off" />
        <button type="button" class="search-clear" aria-label="Clear search">
          <i class="fas fa-times"></i>
        </button>
        <span class="search-icon">
          <i class="fas fa-search"></i>
        </span>
      </div>
      <div class="search-dropdown" id="search-results"></div>
    </div>
    <div class="nav-area">
      <button class="nav-toggle" aria-label="Toggle navigation">
        <i class="fas fa-bars"></i>
      </button>
      <nav class="main-nav" aria-label="Main navigation">
        <ul>
          <li><a href="best-seller.html">Best Seller</a></li>
          <li><a href="books.html">Books</a></li>
          <li><a href="electronics.html">Electronics</a></li>
          <li><a href="foods.html">Foods</a></li>
          <li><a href="kids-toys.html">Kids Toys</a></li>
          <li><a href="beauty.html">Beauty</a></li>
          <li><a href="others.html">Others</a></li>
          <li><a href="contact.html">Contact</a></li>
        </ul>
      </nav>
    </div>
  </div>
</header>`;
  }

  function footerTemplate() {
    const year = new Date().getFullYear();
    return `
<footer class="site-footer">
  <div class="footer-inner">
    <div class="footer-main">
      <div class="footer-brand">
        <div class="footer-logo">
          <img src="assets/logo.png" alt="Rokomari Promo logo" />
          <span>Rokomari Promo Hub</span>
        </div>
        <p class="footer-text">
          আমরা এখানে শুধু অফার, কুপন ও ব্যাংক ডিসকাউন্ট তথ্য সাজিয়ে দেই। এই সাইটের সাথে Rokomari-এর কোনো অফিসিয়াল সম্পর্ক নেই।
        </p>
      </div>
      <div class="footer-links-wrap">
        <h3 class="footer-heading">Important Links</h3>
        <ul class="footer-links">
          <li><a href="best-seller.html">Best Seller</a></li>
          <li><a href="books.html">Books</a></li>
          <li><a href="electronics.html">Electronics</a></li>
          <li><a href="foods.html">Foods</a></li>
          <li><a href="kids-toys.html">Kids Toys</a></li>
          <li><a href="beauty.html">Beauty</a></li>
          <li><a href="others.html">Others</a></li>
          <li><a href="contact.html">Contact</a></li>
        </ul>
      </div>
      <div class="footer-note-wrap">
        <h3 class="footer-heading">How this works</h3>
        <p class="footer-note">
          প্রতিটি ক্যাটাগরিতে আমরা চলমান অফার, ব্যাংক ক্যাম্পেইন ও কুপন কোডগুলো সাজিয়ে রাখি। শপিংয়ের আগে দ্রুত দেখে নিতে পারেন কোন কোড চলছে,
          মিনিমাম অর্ডার কত এবং কিভাবে Apply করতে হবে।
        </p>
      </div>
    </div>
    <div class="footer-strip">
      <p class="footer-strip-text">
        নতুন কোনো Rokomari অফার বা কুপন দেখেছেন? আমাদের জানিয়ে দিন, আমরা লিস্টে যোগ করে দেবো।
      </p>
      <a href="contact.html" class="btn btn-primary">
        <i class="fas fa-paper-plane"></i>
        Request a code
      </a>
    </div>
    <div class="footer-bottom">
      <span>© ${year} <span class="footer-site-name">Rokomari Promo Hub</span>. All rights reserved.</span>
    </div>
  </div>
</footer>`;
  }

  function faqTemplate() {
    return `
<section class="faq-section">
  <div class="faq-inner">
    <div class="faq-header">
      <h2 class="faq-title">প্রশ্নোত্তর (FAQ)</h2>
      <p class="faq-subtitle">
        Rokomari প্রোমো কোড, ব্যাংক অফার আর ডিসকাউন্ট নিয়ে আমাদের কাছে যে প্রশ্নগুলো বেশি আসে, সেগুলোর উত্তর নিচে দেওয়া হলো।
      </p>
    </div>
    <div class="faq-list">
      <details class="faq-item">
        <summary>Rokomari-তে প্রোমো কোড কোথায় Apply করতে হয়?</summary>
        <div class="faq-body">
          <p>চেকআউট পেইজে “Promo Code / Coupon” নামে একটি ইনপুট বক্স থাকে। সেখানে কোডটি লিখে <strong>Apply</strong> বাটন চাপুন। সঠিক হলে মোট টাকার নিচে ডিসকাউন্ট দেখাবে।</p>
        </div>
      </details>
      <details class="faq-item">
        <summary>প্রোমো কোড কি সব প্রোডাক্টে কাজ করে?</summary>
        <div class="faq-body">
          <p>না, অনেক কোড নির্দিষ্ট ক্যাটাগরি বা নির্দিষ্ট বিক্রেতার পণ্যেই কাজ করে। আমাদের লিস্টে সাধারণত লিখে দেওয়া থাকে কোন ক্যাটাগরি বা মিনিমাম অর্ডার ভ্যালু দরকার।</p>
        </div>
      </details>
      <details class="faq-item">
        <summary>একসাথে একাধিক প্রোমো কোড ব্যবহার করা যায়?</summary>
        <div class="faq-body">
          <p>সাধারণত এক অর্ডারে একটি মাত্র কুপন কোড Apply করা যায়। তবে কিছু ক্ষেত্রে ব্যাংক ক্যাশব্যাক + কুপন কোড একসাথে কাজ করতে পারে, সেটি অফারের শর্তের ওপর নির্ভর করে।</p>
        </div>
      </details>
      <details class="faq-item">
        <summary>প্রোমো কোডের মেয়াদ কীভাবে বুঝবো?</summary>
        <div class="faq-body">
          <p>প্রতিটি অফারের পাশে আমরা চেষ্টা করি Expiry Date বা “Valid till” উল্লেখ করতে। যদি সাইটে সরাসরি উল্লেখ না থাকে, তাহলে কোড কাজ না করলে ধরে নিতে হবে মেয়াদ শেষ হয়ে গেছে।</p>
        </div>
      </details>
      <details class="faq-item">
        <summary>Bank অফার আর কুপন কোড কি একসাথে নেওয়া যায়?</summary>
        <div class="faq-body">
          <p>অনেক সময় “Bank Discount + Coupon” একই অর্ডারে যুক্ত হয় না। কিছু ক্যাম্পেইনে আবার পারলে-ও পারে। অফারের শর্ত (T&amp;C) ভালো করে পড়ে নিন, আর প্রয়োজনে ছোট অর্ডার দিয়ে টেস্ট করে দেখতে পারেন।</p>
        </div>
      </details>
      <details class="faq-item">
        <summary>প্রোমো কোড কাজ না করলে কী করবো?</summary>
        <div class="faq-body">
          <p>প্রথমে ক্যাটাগরি, মিনিমাম অর্ডার ভ্যালু আর পেমেন্ট মেথড মিলিয়ে দেখুন। সব ঠিক থাকলে এবং তবুও কোড কাজ না করলে, Rokomari সাপোর্টে যোগাযোগ করতে পারেন বা নতুন কোডের জন্য আমাদের Contact পেইজে মেসেজ দিতে পারেন।</p>
        </div>
      </details>
    </div>
  </div>
</section>`;
  }

  function inject() {
    var headerHost = document.querySelector('[data-include="header"]');
    if (headerHost) {
      headerHost.outerHTML = headerTemplate();
    }
    var footerHost = document.querySelector('[data-include="footer"]');
    if (footerHost) {
      footerHost.outerHTML = footerTemplate();
    }
    var faqHost = document.querySelector('[data-include="faq"]');
    if (faqHost) {
      faqHost.outerHTML = faqTemplate();
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', inject);
  } else {
    inject();
  }
})();
