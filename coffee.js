document.getElementById('place-order-btn').addEventListener('click', function() {
    const checkboxes = document.querySelectorAll('input[type="checkbox"]:checked');
    const selectedItems = Array.from(checkboxes).map(cb => cb.nextElementSibling.textContent.trim());

    if (selectedItems.length > 0) {
        alert("سيتم تحضبر طلبك، نتمنى لك يومًا سعيدًا!\nالطلبات المختارة:\n" + selectedItems.join('\n'));
    } else {
        alert("الرجاء اختيار نوع قهوة واحد على الأقل قبل إتمام الطلب.");
    }
});