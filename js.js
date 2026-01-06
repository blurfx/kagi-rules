// https://kagi.com/settings/user_ranked

result = {
  pin: [],
  lower: [],
  higher: [],
  block: [],
};

document.querySelectorAll("._0_rules_table tbody tr").forEach((row) => {
  const domain = row.querySelector("._0_rule_domain_name")?.textContent?.trim();
  const iconUse = row.querySelector(".s-row-icon:last-child svg use");
  const iconHref =
    iconUse?.getAttribute("xlink:href") || iconUse?.getAttribute("href");

  if (domain && iconHref) {
    if (iconHref === "#icon_shield_ban") {
      result.block.push(domain);
    } else if (iconHref === "#icon_shield_lower") {
      result.lower.push(domain);
    } else if (iconHref === "#icon_shield_higher") {
      result.higher.push(domain);
    } else if (iconHref === "#icon_shield_boost") {
      result.pin.push(domain);
    }
  }
});

console.log(result);
