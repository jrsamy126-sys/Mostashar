alert('✅ التحديث اشتغل بنجاح!');
document.body.style.border = '8px solid #00ff00';
var d = document.createElement('div');
d.style.cssText = 'position:fixed;top:0;left:0;right:0;z-index:999999;background:#00c853;color:#fff;padding:15px;text-align:center;font-weight:900;font-size:16px;direction:rtl;';
d.textContent = '✅ تم تحميل التحديث الخارجي بنجاح';
document.body.appendChild(d);
console.log('TEST BUNDLE LOADED OK');
