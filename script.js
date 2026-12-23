document.getElementById('year').textContent = new Date().getFullYear();
document.getElementById('orderForm').addEventListener('submit', async (event) => {
  event.preventDefault();
  const service = document.getElementById('service').value;
  const details = document.getElementById('details').value.trim();
  const message = `مرحبًا نور، بدي أطلب خدمة: ${service}\n\nتفاصيل الطلب:\n${details}\n\nممكن تبعتيلي النطاق والسعر والمدة؟`;
  const result = document.getElementById('formResult');
  result.style.display = 'block';
  result.textContent = message;
  try {
    await navigator.clipboard.writeText(message);
    result.textContent = message + '\n\nتم نسخ الرسالة، الصقها في وسيلة التواصل المتفق عليها.';
  } catch (error) {}
});
