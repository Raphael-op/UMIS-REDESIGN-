function getMonthname(month) {
  const months = [
    "Invalid month",
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  if (month >= 1 && month <= 12 && Number.isInteger(month)) {
    return months[month];
  }

  return months[0];
}

module.exports = getMonthname;