/**
 * 原创手绘绘本风 SVG 插画库
 * 包含 6 种萌趣水果/食材、4 个小动物伙伴、以及果园奖励贴纸
 */

export const FRUITS = [
  {
    id: 'apple',
    name: '红苹果',
    unit: '个',
    color: '#FF5E5B',
    softBg: '#FFE8E7',
    svg: `
      <svg viewBox="0 0 100 100" class="fruit-svg" aria-hidden="true">
        <!-- 投影 -->
        <ellipse cx="50" cy="90" rx="26" ry="6" fill="rgba(120,65,45,0.16)"/>
        <!-- 果蒂 -->
        <path d="M50 28 Q52 14 58 10" stroke="#7A4B2A" stroke-width="5.5" stroke-linecap="round" fill="none"/>
        <!-- 叶子 -->
        <path d="M52 24 Q68 10 78 20 Q68 32 52 24 Z" fill="#5CCB5F" stroke="#369A42" stroke-width="2.5" stroke-linejoin="round"/>
        <path d="M55 23 Q65 19 72 20" stroke="#A6F09B" stroke-width="2" stroke-linecap="round" fill="none"/>
        <!-- 苹果身体 -->
        <path d="M50 30 C36 22, 16 32, 18 56 C20 78, 36 88, 50 84 C64 88, 80 78, 82 56 C84 32, 64 22, 50 30 Z"
              fill="url(#appleGrad)" stroke="#B81D2D" stroke-width="2.8" stroke-linejoin="round"/>
        <!-- 高光 -->
        <ellipse cx="33" cy="45" rx="7" ry="12" transform="rotate(-22 33 45)" fill="rgba(255,255,255,0.38)"/>
        <circle cx="30" cy="59" r="3" fill="rgba(255,255,255,0.35)"/>
        <!-- 萌萌笑脸 -->
        <circle cx="40" cy="56" r="3.4" fill="#4A1A1A"/>
        <circle cx="38.8" cy="54.8" r="1.2" fill="#FFF"/>
        <circle cx="60" cy="56" r="3.4" fill="#4A1A1A"/>
        <circle cx="58.8" cy="54.8" r="1.2" fill="#FFF"/>
        <ellipse cx="33" cy="62" rx="4.5" ry="2.6" fill="#FF9EB5" opacity="0.7"/>
        <ellipse cx="67" cy="62" rx="4.5" ry="2.6" fill="#FF9EB5" opacity="0.7"/>
        <path d="M45 61 Q50 67 55 61" stroke="#4A1A1A" stroke-width="2.8" stroke-linecap="round" fill="none"/>
      </svg>
    `
  },
  {
    id: 'strawberry',
    name: '大草莓',
    unit: '颗',
    color: '#FF4F79',
    softBg: '#FFE5EC',
    svg: `
      <svg viewBox="0 0 100 100" class="fruit-svg" aria-hidden="true">
        <ellipse cx="50" cy="91" rx="22" ry="5.5" fill="rgba(120,65,45,0.16)"/>
        <!-- 草莓身体 -->
        <path d="M50 88 C30 85, 18 58, 22 40 C25 27, 38 24, 50 26 C62 24, 75 27, 78 40 C82 58, 70 85, 50 88 Z"
              fill="url(#berryGrad)" stroke="#B0153F" stroke-width="2.8" stroke-linejoin="round"/>
        <!-- 小籽 -->
        <ellipse cx="32" cy="46" rx="2" ry="3.2" fill="#FFE082" transform="rotate(-12 32 46)"/>
        <ellipse cx="68" cy="46" rx="2" ry="3.2" fill="#FFE082" transform="rotate(12 68 46)"/>
        <ellipse cx="36" cy="70" rx="2" ry="3" fill="#FFE082" transform="rotate(-15 36 70)"/>
        <ellipse cx="64" cy="70" rx="2" ry="3" fill="#FFE082" transform="rotate(15 64 70)"/>
        <ellipse cx="50" cy="78" rx="2" ry="3" fill="#FFE082"/>
        <!-- 高光 -->
        <ellipse cx="34" cy="38" rx="5" ry="9" transform="rotate(-25 34 38)" fill="rgba(255,255,255,0.34)"/>
        <!-- 叶子帽 -->
        <path d="M26 30 Q38 18 50 26 Q62 18 74 30 Q62 34 56 29 Q50 38 44 29 Q38 34 26 30 Z"
              fill="#5CCB5F" stroke="#2F8F3B" stroke-width="2.5" stroke-linejoin="round"/>
        <path d="M50 24 Q50 14 55 11" stroke="#369A42" stroke-width="4.5" stroke-linecap="round" fill="none"/>
        <!-- 笑脸 -->
        <circle cx="41" cy="54" r="3.3" fill="#4A1221"/>
        <circle cx="39.8" cy="52.8" r="1.1" fill="#FFF"/>
        <circle cx="59" cy="54" r="3.3" fill="#4A1221"/>
        <circle cx="57.8" cy="52.8" r="1.1" fill="#FFF"/>
        <ellipse cx="34" cy="59" rx="4" ry="2.2" fill="#FFB3C6" opacity="0.75"/>
        <ellipse cx="66" cy="59" rx="4" ry="2.2" fill="#FFB3C6" opacity="0.75"/>
        <path d="M46 59 Q50 64 54 59" stroke="#4A1221" stroke-width="2.6" stroke-linecap="round" fill="none"/>
      </svg>
    `
  },
  {
    id: 'orange',
    name: '甜橘子',
    unit: '个',
    color: '#FF922B',
    softBg: '#FFF0DB',
    svg: `
      <svg viewBox="0 0 100 100" class="fruit-svg" aria-hidden="true">
        <ellipse cx="50" cy="90" rx="28" ry="6" fill="rgba(120,65,45,0.16)"/>
        <!-- 橘子身体 -->
        <ellipse cx="50" cy="58" rx="33" ry="29" fill="url(#orangeGrad)" stroke="#C8500B" stroke-width="2.8"/>
        <!-- 橘皮纹理小点 -->
        <circle cx="28" cy="64" r="1.6" fill="#D95D14" opacity="0.45"/>
        <circle cx="72" cy="62" r="1.6" fill="#D95D14" opacity="0.45"/>
        <circle cx="67" cy="72" r="1.4" fill="#D95D14" opacity="0.45"/>
        <!-- 蒂和叶子 -->
        <path d="M50 29 Q50 18 46 14" stroke="#6E4728" stroke-width="5" stroke-linecap="round" fill="none"/>
        <path d="M50 26 Q66 12 78 24 Q65 34 50 26 Z" fill="#63D471" stroke="#2F8F3B" stroke-width="2.4" stroke-linejoin="round"/>
        <!-- 高光 -->
        <ellipse cx="34" cy="46" rx="8" ry="11" transform="rotate(-28 34 46)" fill="rgba(255,255,255,0.4)"/>
        <!-- 笑脸 -->
        <circle cx="40" cy="58" r="3.4" fill="#4D260A"/>
        <circle cx="38.8" cy="56.8" r="1.2" fill="#FFF"/>
        <circle cx="60" cy="58" r="3.4" fill="#4D260A"/>
        <circle cx="58.8" cy="56.8" r="1.2" fill="#FFF"/>
        <ellipse cx="32" cy="63" rx="4.5" ry="2.6" fill="#FF6B6B" opacity="0.45"/>
        <ellipse cx="68" cy="63" rx="4.5" ry="2.6" fill="#FF6B6B" opacity="0.45"/>
        <path d="M45 63 Q50 69 55 63" stroke="#4D260A" stroke-width="2.8" stroke-linecap="round" fill="none"/>
      </svg>
    `
  },
  {
    id: 'banana',
    name: '金香蕉',
    unit: '根',
    color: '#F5B700',
    softBg: '#FFF8D6',
    svg: `
      <svg viewBox="0 0 100 100" class="fruit-svg" aria-hidden="true">
        <ellipse cx="52" cy="90" rx="28" ry="5.5" fill="rgba(120,65,45,0.16)"/>
        <!-- 香蕉柄 -->
        <path d="M68 18 L74 12 L80 16 L74 24 Z" fill="#8D5B2D" stroke="#5E3A1B" stroke-width="2.2" stroke-linejoin="round"/>
        <!-- 香蕉身体 -->
        <path d="M72 22 C86 48, 72 82, 34 86 C20 87, 12 78, 17 70 C24 66, 36 66, 48 56 C59 46, 63 33, 66 22 Z"
              fill="url(#bananaGrad)" stroke="#C28100" stroke-width="2.8" stroke-linejoin="round"/>
        <!-- 高光 -->
        <path d="M65 34 C66 50, 56 66, 34 73" stroke="rgba(255,255,255,0.6)" stroke-width="4.5" stroke-linecap="round" fill="none"/>
        <!-- 笑脸 -->
        <circle cx="48" cy="64" r="3.1" fill="#4D3200"/>
        <circle cx="47" cy="63" r="1.1" fill="#FFF"/>
        <circle cx="62" cy="56" r="3.1" fill="#4D3200"/>
        <circle cx="61" cy="55" r="1.1" fill="#FFF"/>
        <ellipse cx="44" cy="70" rx="3.8" ry="2.2" fill="#FF8C8C" opacity="0.55"/>
        <ellipse cx="68" cy="61" rx="3.8" ry="2.2" fill="#FF8C8C" opacity="0.55"/>
        <path d="M53 64 Q58 67 61 62" stroke="#4D3200" stroke-width="2.5" stroke-linecap="round" fill="none"/>
      </svg>
    `
  },
  {
    id: 'grape',
    name: '紫葡萄',
    unit: '串',
    color: '#9B5DE5',
    softBg: '#F3E8FF',
    svg: `
      <svg viewBox="0 0 100 100" class="fruit-svg" aria-hidden="true">
        <ellipse cx="50" cy="91" rx="22" ry="5.5" fill="rgba(120,65,45,0.16)"/>
        <!-- 茎和卷须 -->
        <path d="M50 28 Q50 15 44 12" stroke="#6E4728" stroke-width="4.8" stroke-linecap="round" fill="none"/>
        <path d="M50 24 Q66 10 76 22 Q63 32 50 24 Z" fill="#5CCB5F" stroke="#2F8F3B" stroke-width="2.4" stroke-linejoin="round"/>
        <!-- 葡萄粒群 -->
        <circle cx="34" cy="40" r="12" fill="url(#grapeGrad)" stroke="#5A219B" stroke-width="2.4"/>
        <circle cx="66" cy="40" r="12" fill="url(#grapeGrad)" stroke="#5A219B" stroke-width="2.4"/>
        <circle cx="50" cy="36" r="12.5" fill="url(#grapeGrad)" stroke="#5A219B" stroke-width="2.4"/>
        <circle cx="39" cy="56" r="12.5" fill="url(#grapeGrad)" stroke="#5A219B" stroke-width="2.4"/>
        <circle cx="61" cy="56" r="12.5" fill="url(#grapeGrad)" stroke="#5A219B" stroke-width="2.4"/>
        <circle cx="50" cy="72" r="12.5" fill="url(#grapeGrad)" stroke="#5A219B" stroke-width="2.4"/>
        <!-- 中心大粒（带表情） -->
        <circle cx="50" cy="54" r="14" fill="url(#grapeGrad)" stroke="#5A219B" stroke-width="2.5"/>
        <!-- 高光 -->
        <circle cx="30" cy="36" r="3" fill="rgba(255,255,255,0.45)"/>
        <circle cx="46" cy="31" r="3" fill="rgba(255,255,255,0.45)"/>
        <circle cx="62" cy="36" r="3" fill="rgba(255,255,255,0.45)"/>
        <!-- 笑脸 -->
        <circle cx="44" cy="53" r="2.8" fill="#321159"/>
        <circle cx="43.2" cy="52" r="1" fill="#FFF"/>
        <circle cx="56" cy="53" r="2.8" fill="#321159"/>
        <circle cx="55.2" cy="52" r="1" fill="#FFF"/>
        <path d="M46.5 58 Q50 62 53.5 58" stroke="#321159" stroke-width="2.3" stroke-linecap="round" fill="none"/>
      </svg>
    `
  },
  {
    id: 'carrot',
    name: '胡萝卜',
    unit: '根',
    color: '#FF7B29',
    softBg: '#FFEDE0',
    svg: `
      <svg viewBox="0 0 100 100" class="fruit-svg" aria-hidden="true">
        <ellipse cx="50" cy="91" rx="20" ry="5" fill="rgba(120,65,45,0.16)"/>
        <!-- 顶部绿叶 -->
        <path d="M50 30 Q36 10 30 22 Q40 28 50 30 Z" fill="#5CCB5F" stroke="#2F8F3B" stroke-width="2.3" stroke-linejoin="round"/>
        <path d="M50 30 Q50 6 58 14 Q56 24 50 30 Z" fill="#74E077" stroke="#2F8F3B" stroke-width="2.3" stroke-linejoin="round"/>
        <path d="M50 30 Q68 12 72 24 Q60 30 50 30 Z" fill="#5CCB5F" stroke="#2F8F3B" stroke-width="2.3" stroke-linejoin="round"/>
        <!-- 胡萝卜身体 -->
        <path d="M29 36 C28 28, 72 28, 71 36 C68 58, 58 86, 50 88 C42 86, 32 58, 29 36 Z"
              fill="url(#carrotGrad)" stroke="#C24704" stroke-width="2.8" stroke-linejoin="round"/>
        <!-- 横纹 -->
        <path d="M35 44 Q42 46 46 45" stroke="#D94E07" stroke-width="2.3" stroke-linecap="round" opacity="0.5"/>
        <path d="M56 64 Q61 65 64 63" stroke="#D94E07" stroke-width="2.3" stroke-linecap="round" opacity="0.5"/>
        <!-- 高光 -->
        <path d="M37 38 Q39 52 43 66" stroke="rgba(255,255,255,0.38)" stroke-width="4" stroke-linecap="round" fill="none"/>
        <!-- 笑脸 -->
        <circle cx="43" cy="52" r="3.1" fill="#4D1F05"/>
        <circle cx="42" cy="51" r="1.1" fill="#FFF"/>
        <circle cx="57" cy="52" r="3.1" fill="#4D1F05"/>
        <circle cx="56" cy="51" r="1.1" fill="#FFF"/>
        <ellipse cx="37" cy="57" rx="3.8" ry="2.2" fill="#FFB3B3" opacity="0.65"/>
        <ellipse cx="63" cy="57" rx="3.8" ry="2.2" fill="#FFB3B3" opacity="0.65"/>
        <path d="M46 57 Q50 62 54 57" stroke="#4D1F05" stroke-width="2.5" stroke-linecap="round" fill="none"/>
      </svg>
    `
  }
];

/**
 * 小动物伙伴（支持不同表情状态）
 */
export const BUDDIES = [
  {
    id: 'bear',
    name: '小熊豆豆',
    unlockStars: 0,
    favorite: 'apple',
    accent: '#C68B59',
    render(mood = 'idle') {
      const eyes =
        mood === 'happy'
          ? `<path d="M56 76 Q62 68 68 76" stroke="#3E2516" stroke-width="4.2" stroke-linecap="round" fill="none"/>
             <path d="M92 76 Q98 68 104 76" stroke="#3E2516" stroke-width="4.2" stroke-linecap="round" fill="none"/>`
          : `<g class="buddy-eyes">
               <circle cx="62" cy="74" r="5.5" fill="#3E2516"/>
               <circle cx="60" cy="72" r="2" fill="#FFF"/>
               <circle cx="98" cy="74" r="5.5" fill="#3E2516"/>
               <circle cx="96" cy="72" r="2" fill="#FFF"/>
             </g>`;

      const mouth =
        mood === 'eating'
          ? `<ellipse cx="80" cy="96" rx="10" ry="11" fill="#8C2D2D" stroke="#3E2516" stroke-width="3"/>
             <ellipse cx="80" cy="102" rx="6" ry="4" fill="#FF8FA3"/>`
          : mood === 'happy'
          ? `<path d="M68 92 Q80 108 92 92 Z" fill="#FF758F" stroke="#3E2516" stroke-width="3" stroke-linejoin="round"/>`
          : mood === 'thinking'
          ? `<circle cx="80" cy="96" r="4.5" fill="none" stroke="#3E2516" stroke-width="3.2"/>`
          : `<path d="M72 93 Q80 101 88 93" stroke="#3E2516" stroke-width="3.5" stroke-linecap="round" fill="none"/>`;

      const arms =
        mood === 'happy'
          ? `<ellipse cx="32" cy="102" rx="13" ry="20" transform="rotate(-38 32 102)" fill="#B67A4B" stroke="#6E4427" stroke-width="3.5"/>
             <ellipse cx="128" cy="102" rx="13" ry="20" transform="rotate(38 128 102)" fill="#B67A4B" stroke="#6E4427" stroke-width="3.5"/>`
          : `<ellipse cx="34" cy="124" rx="13" ry="19" transform="rotate(18 34 124)" fill="#B67A4B" stroke="#6E4427" stroke-width="3.5"/>
             <ellipse cx="126" cy="124" rx="13" ry="19" transform="rotate(-18 126 124)" fill="#B67A4B" stroke="#6E4427" stroke-width="3.5"/>`;

      return `
        <svg viewBox="0 0 160 170" class="buddy-svg mood-${mood}" aria-label="小熊豆豆">
          <!-- 投影 -->
          <ellipse cx="80" cy="158" rx="48" ry="9" fill="rgba(105,65,40,0.16)"/>
          <!-- 身体 -->
          <ellipse cx="80" cy="128" rx="42" ry="34" fill="#C68B59" stroke="#6E4427" stroke-width="3.8"/>
          <ellipse cx="80" cy="133" rx="26" ry="22" fill="#F6DFC2"/>
          <!-- 小围巾 -->
          <path d="M46 108 Q80 124 114 108 Q110 118 80 126 Q50 118 46 108 Z" fill="#FF6B6B" stroke="#B83232" stroke-width="2.8" stroke-linejoin="round"/>
          <!-- 手臂 -->
          ${arms}
          <!-- 小脚 -->
          <ellipse cx="56" cy="154" rx="14" ry="9" fill="#B67A4B" stroke="#6E4427" stroke-width="3.2"/>
          <ellipse cx="104" cy="154" rx="14" ry="9" fill="#B67A4B" stroke="#6E4427" stroke-width="3.2"/>
          <!-- 头部组 -->
          <g class="buddy-head">
            <!-- 耳朵 -->
            <circle cx="42" cy="40" r="17" fill="#C68B59" stroke="#6E4427" stroke-width="3.8"/>
            <circle cx="42" cy="40" r="9" fill="#F2B8A2"/>
            <circle cx="118" cy="40" r="17" fill="#C68B59" stroke="#6E4427" stroke-width="3.8"/>
            <circle cx="118" cy="40" r="9" fill="#F2B8A2"/>
            <!-- 脸 -->
            <ellipse cx="80" cy="76" rx="46" ry="40" fill="#C68B59" stroke="#6E4427" stroke-width="3.8"/>
            <!-- 嘴部浅色区 -->
            <ellipse cx="80" cy="90" rx="22" ry="17" fill="#F6DFC2"/>
            <!-- 腮红 -->
            <ellipse cx="47" cy="85" rx="8" ry="5" fill="#FF9EB5" opacity="0.72"/>
            <ellipse cx="113" cy="85" rx="8" ry="5" fill="#FF9EB5" opacity="0.72"/>
            <!-- 眼睛 -->
            ${eyes}
            <!-- 鼻子 -->
            <ellipse cx="80" cy="82" rx="7" ry="5.2" fill="#4A2B18"/>
            <ellipse cx="78" cy="80.5" rx="2.2" ry="1.3" fill="#FFF" opacity="0.5"/>
            <!-- 嘴巴 -->
            ${mouth}
          </g>
        </svg>
      `;
    }
  },
  {
    id: 'bunny',
    name: '小兔棉花',
    unlockStars: 5,
    favorite: 'carrot',
    accent: '#FF9EB5',
    render(mood = 'idle') {
      const eyes =
        mood === 'happy'
          ? `<path d="M56 82 Q62 74 68 82" stroke="#4A2D39" stroke-width="4" stroke-linecap="round" fill="none"/>
             <path d="M92 82 Q98 74 104 82" stroke="#4A2D39" stroke-width="4" stroke-linecap="round" fill="none"/>`
          : `<g class="buddy-eyes">
               <circle cx="62" cy="80" r="5.5" fill="#4A2D39"/>
               <circle cx="60" cy="78" r="2" fill="#FFF"/>
               <circle cx="98" cy="80" r="5.5" fill="#4A2D39"/>
               <circle cx="96" cy="78" r="2" fill="#FFF"/>
             </g>`;

      const mouth =
        mood === 'eating'
          ? `<ellipse cx="80" cy="99" rx="9" ry="10" fill="#B53852" stroke="#4A2D39" stroke-width="3"/>`
          : mood === 'happy'
          ? `<path d="M70 95 Q80 109 90 95 Z" fill="#FF758F" stroke="#4A2D39" stroke-width="2.8"/>`
          : `<path d="M72 95 Q76 100 80 95 Q84 100 88 95" stroke="#4A2D39" stroke-width="3.2" stroke-linecap="round" fill="none"/>`;

      return `
        <svg viewBox="0 0 160 175" class="buddy-svg mood-${mood}" aria-label="小兔棉花">
          <ellipse cx="80" cy="162" rx="44" ry="8" fill="rgba(105,65,40,0.15)"/>
          <!-- 身体 -->
          <ellipse cx="80" cy="133" rx="38" ry="30" fill="#FFF9F5" stroke="#C8A9B2" stroke-width="3.5"/>
          <ellipse cx="80" cy="136" rx="22" ry="18" fill="#FFE6EE"/>
          <!-- 蝴蝶结 -->
          <path d="M68 112 L80 118 L68 124 Z M92 112 L80 118 L92 124 Z" fill="#6BCB77" stroke="#368A45" stroke-width="2.2" stroke-linejoin="round"/>
          <circle cx="80" cy="118" r="4.5" fill="#FFD166" stroke="#368A45" stroke-width="2"/>
          <!-- 小手 -->
          <ellipse cx="42" cy="128" rx="11" ry="16" transform="rotate(20 42 128)" fill="#FFF9F5" stroke="#C8A9B2" stroke-width="3.2"/>
          <ellipse cx="118" cy="128" rx="11" ry="16" transform="rotate(-20 118 128)" fill="#FFF9F5" stroke="#C8A9B2" stroke-width="3.2"/>
          <g class="buddy-head">
            <!-- 长耳朵 -->
            <ellipse cx="58" cy="36" rx="13" ry="32" transform="rotate(-10 58 36)" fill="#FFF9F5" stroke="#C8A9B2" stroke-width="3.5"/>
            <ellipse cx="58" cy="38" rx="7" ry="22" transform="rotate(-10 58 38)" fill="#FFB8CB"/>
            <ellipse cx="102" cy="36" rx="13" ry="32" transform="rotate(10 102 36)" fill="#FFF9F5" stroke="#C8A9B2" stroke-width="3.5"/>
            <ellipse cx="102" cy="38" rx="7" ry="22" transform="rotate(10 102 38)" fill="#FFB8CB"/>
            <!-- 脸 -->
            <ellipse cx="80" cy="83" rx="44" ry="37" fill="#FFF9F5" stroke="#C8A9B2" stroke-width="3.5"/>
            <ellipse cx="49" cy="91" rx="8" ry="5" fill="#FFB3C6" opacity="0.8"/>
            <ellipse cx="111" cy="91" rx="8" ry="5" fill="#FFB3C6" opacity="0.8"/>
            ${eyes}
            <polygon points="80,91 75,85 85,85" fill="#FF758F"/>
            ${mouth}
          </g>
        </svg>
      `;
    }
  },
  {
    id: 'panda',
    name: '熊猫团团',
    unlockStars: 10,
    favorite: 'grape',
    accent: '#6BCB77',
    render(mood = 'idle') {
      const eyes =
        mood === 'happy'
          ? `<path d="M55 78 Q61 71 67 78" stroke="#FFF" stroke-width="3.8" stroke-linecap="round" fill="none"/>
             <path d="M93 78 Q99 71 105 78" stroke="#FFF" stroke-width="3.8" stroke-linecap="round" fill="none"/>`
          : `<g class="buddy-eyes">
               <circle cx="62" cy="77" r="4.5" fill="#FFF"/>
               <circle cx="62" cy="77" r="2.2" fill="#222"/>
               <circle cx="98" cy="77" r="4.5" fill="#FFF"/>
               <circle cx="98" cy="77" r="2.2" fill="#222"/>
             </g>`;

      const mouth =
        mood === 'eating'
          ? `<ellipse cx="80" cy="97" rx="9" ry="10" fill="#B83B4A" stroke="#2D3142" stroke-width="3"/>`
          : mood === 'happy'
          ? `<path d="M70 93 Q80 107 90 93 Z" fill="#FF758F" stroke="#2D3142" stroke-width="2.8"/>`
          : `<path d="M72 93 Q80 100 88 93" stroke="#2D3142" stroke-width="3.4" stroke-linecap="round" fill="none"/>`;

      return `
        <svg viewBox="0 0 160 170" class="buddy-svg mood-${mood}" aria-label="熊猫团团">
          <ellipse cx="80" cy="158" rx="46" ry="8" fill="rgba(50,60,70,0.16)"/>
          <ellipse cx="80" cy="129" rx="42" ry="33" fill="#FFF" stroke="#363946" stroke-width="3.6"/>
          <!-- 黑肩带 -->
          <path d="M40 120 Q80 132 120 120 Q118 106 80 108 Q42 106 40 120 Z" fill="#363946"/>
          <ellipse cx="36" cy="124" rx="12" ry="18" transform="rotate(20 36 124)" fill="#363946"/>
          <ellipse cx="124" cy="124" rx="12" ry="18" transform="rotate(-20 124 124)" fill="#363946"/>
          <ellipse cx="56" cy="154" rx="14" ry="9" fill="#363946"/>
          <ellipse cx="104" cy="154" rx="14" ry="9" fill="#363946"/>
          <g class="buddy-head">
            <circle cx="43" cy="43" r="16" fill="#363946"/>
            <circle cx="117" cy="43" r="16" fill="#363946"/>
            <ellipse cx="80" cy="78" rx="46" ry="39" fill="#FFF" stroke="#363946" stroke-width="3.6"/>
            <!-- 黑眼圈 -->
            <ellipse cx="61" cy="78" rx="13" ry="15" transform="rotate(14 61 78)" fill="#363946"/>
            <ellipse cx="99" cy="78" rx="13" ry="15" transform="rotate(-14 99 78)" fill="#363946"/>
            <ellipse cx="46" cy="91" rx="7" ry="4.5" fill="#FF9EB5" opacity="0.75"/>
            <ellipse cx="114" cy="91" rx="7" ry="4.5" fill="#FF9EB5" opacity="0.75"/>
            ${eyes}
            <ellipse cx="80" cy="86" rx="6.5" ry="4.5" fill="#363946"/>
            ${mouth}
          </g>
        </svg>
      `;
    }
  },
  {
    id: 'duck',
    name: '小鸭嘎嘎',
    unlockStars: 15,
    favorite: 'banana',
    accent: '#FFD166',
    render(mood = 'idle') {
      const eyes =
        mood === 'happy'
          ? `<path d="M56 76 Q62 68 68 76" stroke="#4D3200" stroke-width="4" stroke-linecap="round" fill="none"/>
             <path d="M92 76 Q98 68 104 76" stroke="#4D3200" stroke-width="4" stroke-linecap="round" fill="none"/>`
          : `<g class="buddy-eyes">
               <circle cx="62" cy="75" r="5.5" fill="#4D3200"/>
               <circle cx="60" cy="73" r="2" fill="#FFF"/>
               <circle cx="98" cy="75" r="5.5" fill="#4D3200"/>
               <circle cx="96" cy="73" r="2" fill="#FFF"/>
             </g>`;

      const beak =
        mood === 'eating' || mood === 'happy'
          ? `<ellipse cx="80" cy="92" rx="16" ry="11" fill="#FF8C24" stroke="#B85200" stroke-width="3"/>
             <ellipse cx="80" cy="95" rx="10" ry="6" fill="#B53852"/>`
          : `<ellipse cx="80" cy="90" rx="16" ry="9" fill="#FF8C24" stroke="#B85200" stroke-width="3"/>
             <path d="M68 90 Q80 95 92 90" stroke="#B85200" stroke-width="2.4" fill="none"/>`;

      return `
        <svg viewBox="0 0 160 170" class="buddy-svg mood-${mood}" aria-label="小鸭嘎嘎">
          <ellipse cx="80" cy="158" rx="44" ry="8" fill="rgba(120,90,30,0.16)"/>
          <ellipse cx="80" cy="128" rx="41" ry="33" fill="#FFE055" stroke="#CC8E00" stroke-width="3.6"/>
          <ellipse cx="36" cy="124" rx="12" ry="18" transform="rotate(24 36 124)" fill="#FFD026" stroke="#CC8E00" stroke-width="3.2"/>
          <ellipse cx="124" cy="124" rx="12" ry="18" transform="rotate(-24 124 124)" fill="#FFD026" stroke="#CC8E00" stroke-width="3.2"/>
          <ellipse cx="58" cy="155" rx="15" ry="7" fill="#FF8C24" stroke="#B85200" stroke-width="2.8"/>
          <ellipse cx="102" cy="155" rx="15" ry="7" fill="#FF8C24" stroke="#B85200" stroke-width="2.8"/>
          <g class="buddy-head">
            <!-- 呆毛 -->
            <path d="M78 36 Q74 16 86 20 Q82 28 84 36" fill="#FFE055" stroke="#CC8E00" stroke-width="3.2" stroke-linejoin="round"/>
            <ellipse cx="80" cy="76" rx="44" ry="39" fill="#FFE055" stroke="#CC8E00" stroke-width="3.6"/>
            <ellipse cx="47" cy="86" rx="8" ry="5" fill="#FF9270" opacity="0.6"/>
            <ellipse cx="113" cy="86" rx="8" ry="5" fill="#FF9270" opacity="0.6"/>
            ${eyes}
            ${beak}
          </g>
        </svg>
      `;
    }
  }
];

/**
 * 果园奖励贴纸徽章
 */
export const STICKERS = [
  { id: 'sun', name: '笑眯眯太阳', unlockStars: 3, emoji: '🌞', color: '#FFE066' },
  { id: 'rainbow', name: '魔法彩虹', unlockStars: 6, emoji: '🌈', color: '#A5D8FF' },
  { id: 'flower', name: '向日葵花', unlockStars: 9, emoji: '🌻', color: '#FFD8A8' },
  { id: 'butterfly', name: '小彩蝴蝶', unlockStars: 12, emoji: '🦋', color: '#D0BFFF' },
  { id: 'cake', name: '草莓蛋糕', unlockStars: 16, emoji: '🍰', color: '#FFC9C9' },
  { id: 'crown', name: '算数小皇冠', unlockStars: 20, emoji: '👑', color: '#FFF3BF' }
];
