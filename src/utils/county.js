// 重庆市区县列表
export const districtList = [
  "万州区",
  "万盛经开区",
  "两江新区",
  "丰都县",
  "九龙坡区",
  "云阳县",
  "北碚区",
  "南岸区",
  "南川区",
  "合川区",
  "垫江县",
  "城口县",
  "大渡口区",
  "大足区",
  "奉节县",
  "巫山县",
  "巫溪县",
  "巴南区",
  "开州区",
  "彭水苗族土家族自治县",
  "忠县",
  "梁平区",
  "武隆区",
  "永川区",
  "江北区",
  "江津区",
  "沙坪坝区",
  "涪陵区",
  "渝中区",
  "渝北区",
  "潼南区",
  "璧山区",
  "石柱土家族自治县",
  "秀山土家族苗族自治县",
  "綦江区",
  "荣昌区",
  "酉阳土家族苗族自治县",
  "铜梁区",
  "长寿区",
  "高新区",
  "黔江区",
];

export const districtCount = 41;
/**
 * 模糊搜索区县
 * @param {string} keyword - 搜索关键词
 * @returns {string[]} 匹配的区县列表
 *
 * @example
 * fuzzySearchDistrict('渝');  // ['大渡口区', '渝中区', '渝北区']
 * fuzzySearchDistrict('');    // 返回全部区县
 */
export const fuzzySearchDistrict = (keyword) => {
  if (!keyword || !keyword.trim()) return districtList;

  const kw = keyword.trim().toLowerCase();
  return districtList.filter((district) => district.toLowerCase().includes(kw));
};
