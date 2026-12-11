const categories = [
  { id: 'meat', name: '荤菜' },
  { id: 'vegetables', name: '蔬菜' },
];

// The short IDs are stored in menus and share codes. Keep them unique and stable.
const dishes = [
  ['m1', 'meat', 'cola-wings', '可乐鸡翅'],
  ['m2', 'meat', 'sweet-sour-ribs', '糖醋排骨'],
  ['m3', 'meat', 'stir-fried-beef', '小炒黄牛肉'],
  ['m4', 'meat', 'cumin-lamb', '孜然羊肉'],
  ['m5', 'meat', 'shrimp-eggs', '虾仁炒蛋'],
  ['m6', 'meat', 'pepper-pork', '辣椒炒肉'],
  ['m7', 'meat', 'red-braised-pork', '红烧肉'],
  ['m8', 'meat', 'steamed-sea-bass', '清蒸鲈鱼'],
  ['m9', 'meat', 'potato-pork', '土豆片炒肉'],
  ['m10', 'meat', 'pepper-chicken-thigh', '青红椒炒鸡腿肉'],
  ['m11', 'meat', 'pepper-shrimp-paste', '青椒虾滑'],
  ['m12', 'meat', 'pepper-eggs-sausage', '青椒鸡蛋炒腊肠'],
  ['m13', 'meat', 'moo-shu-pork', '木须肉'],
  ['m14', 'meat', 'kung-pao-chicken', '宫保鸡丁'],
  ['v1', 'vegetables', 'oyster-lettuce', '蚝油生菜'],
  ['v2', 'vegetables', 'green-pepper-eggs', '青椒炒蛋'],
  ['v3', 'vegetables', 'onion-eggs', '洋葱炒鸡蛋'],
  ['v4', 'vegetables', 'tomato-eggs', '番茄炒蛋'],
  ['v5', 'vegetables', 'sour-potatoes', '酸辣土豆丝'],
  ['v6', 'vegetables', 'torn-cabbage', '手撕包菜'],
  ['v7', 'vegetables', 'garlic-broccoli', '蒜蓉西兰花'],
  ['v8', 'vegetables', 'di-san-xian', '地三鲜'],
  ['v9', 'vegetables', 'wood-ear-eggs', '木耳炒鸡蛋'],
  ['v10', 'vegetables', 'mapo-tofu', '麻婆豆腐'],
  ['v11', 'vegetables', 'scallion-tofu', '小葱拌豆腐'],
].map(([id, category, slug, name]) => ({
  id,
  category,
  slug,
  name,
  photo: `/assets/dishes/${slug}.jpg`,
  detailUrl: `/${category}/pages/detail/index?id=${id}`,
}));

const dishById = new Map(dishes.map((dish) => [dish.id, dish]));

function groupDishes(ids) {
  const selected = new Set(ids);
  return categories.map((category) => ({
    ...category,
    dishes: dishes.filter((dish) => dish.category === category.id && selected.has(dish.id)),
  })).filter((group) => group.dishes.length > 0);
}

module.exports = { categories, dishes, dishById, groupDishes };
