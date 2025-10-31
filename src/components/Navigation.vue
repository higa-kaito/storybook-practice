<template>
  <nav class="navigation">
    <div class="logo">MyApp</div>

    <!-- デバッグ用: 現在のパスを表示 -->
    <div style=" font-size: 12px">
      現在のパス: {{ $route.path }}
    </div>

    <ul class="menu">
      <li>
        <router-link to="/" class="menu-item" active-class="active">
          ホーム
        </router-link>
      </li>
      <li>
        <router-link to="/about" class="menu-item" active-class="active">
          会社概要
        </router-link>
      </li>
      <li>
        <router-link to="/users" class="menu-item" active-class="active">
          ユーザー一覧
        </router-link>
      </li>
      <li>
        <router-link to="/contact" class="menu-item" active-class="active">
          お問い合わせ
        </router-link>
      </li>
    </ul>
  </nav>
</template>
