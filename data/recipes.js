const recipes = {
  m1: ['cola-wings'],
  m2: ['sweet-sour-ribs'],
  m3: ['stir-fried-beef-1', 'stir-fried-beef-2', 'stir-fried-beef-3'],
  m5: ['shrimp-eggs'],
  m6: ['pepper-pork'],
  m9: ['potato-pork'],
  m10: ['pepper-chicken-thigh'],
  m11: ['pepper-shrimp-paste'],
  m12: ['pepper-eggs-sausage-1', 'pepper-eggs-sausage-2'],
  m13: ['moo-shu-pork'],
  m14: ['kung-pao-chicken-1', 'kung-pao-chicken-2'],
  v1: ['oyster-lettuce'],
  v3: ['onion-eggs'],
  v4: ['tomato-eggs-1', 'tomato-eggs-2'],
  v9: ['wood-ear-eggs'],
  v10: ['mapo-tofu-1', 'mapo-tofu-2', 'mapo-tofu-3', 'mapo-tofu-4', 'mapo-tofu-5'],
  v11: ['scallion-tofu'],
};

const steps = {
  m4: [
    '羊腿肉切薄片，加生抽、料酒和少量盐抓匀。洋葱切丝。',
    '热锅少油，下羊肉大火煸炒，待表面微焦，加入洋葱炒香。',
    '撒孜然粒、孜然粉和辣椒粉，翻炒至羊肉熟透，尝味后出锅。',
  ],
  m7: [
    '五花肉切块，冷水下锅加姜片煮开，撇沫后沥干。',
    '将五花肉煸出少量油，放冰糖炒化，加姜、八角、生抽和少许老抽翻匀。',
    '加热水没过肉块，小火炖至软糯，再开盖收汁。',
  ],
  m8: [
    '鲈鱼处理干净后擦干，两面各划几刀，鱼腹放姜片和葱段。',
    '水沸后上锅大火蒸，按鱼的大小调整时间，蒸到鱼肉能轻松拨开。',
    '倒掉盘中蒸出的水，铺上新切的葱丝，淋蒸鱼豉油，再浇少许热油。',
  ],
  v2: [
    '青椒去籽切丝。鸡蛋打散，加少许盐搅匀。',
    '热锅下油炒蛋，刚凝固就盛出。',
    '下青椒炒至断生，倒回鸡蛋，加少许盐翻匀。',
  ],
  v5: [
    '土豆去皮切细丝，用清水冲掉表面淀粉，沥干。干辣椒切段。',
    '热锅下油炒香辣椒，倒入土豆丝，大火翻炒。',
    '沿锅边淋米醋，加盐炒到土豆丝断生，出锅前按口味补一点醋。',
  ],
  v6: [
    '包菜撕成小片，洗净沥干。蒜切片，干辣椒切段。',
    '热锅下油炒香蒜和辣椒，倒入包菜大火翻炒。',
    '叶片变软时加生抽、米醋和少量盐，翻匀即出锅。',
  ],
  v7: [
    '西兰花掰成小朵，洗净。大蒜切末。',
    '西兰花放入沸水焯至颜色鲜亮，沥干水分。',
    '热锅少油炒香蒜末，下西兰花和盐，快速翻匀。',
  ],
  v8: [
    '土豆、茄子和青椒切成大小接近的块。用生抽、糖、淀粉和水调一碗汁。',
    '先将土豆煎熟，再将茄子煎软、青椒炒至断生，分别盛出。',
    '爆香蒜末，倒回三样蔬菜和料汁，翻炒至薄芡裹住食材。',
  ],
};

function getRecipe(dish) {
  return {
    images: (recipes[dish.id] || []).map((name) => `/${dish.category}/recipes/${name}.jpg`),
    steps: steps[dish.id] || [],
  };
}

module.exports = { getRecipe };
