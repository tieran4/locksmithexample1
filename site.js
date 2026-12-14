const businessInfo = {
    hours: "Monday - Friday 8:00am-5:00pm",
    phone: "(555) 123-4567",
    location: "123 Main St, Lansing, MI"
};

document.getElementById("biz-hours").textContent = businessInfo.hours;
document.getElementById("biz-phone").textContent = businessInfo.phone;
document.getElementById("biz-location").textContent = businessInfo.location;