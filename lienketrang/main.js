const animals = [
    {
        ten: "Cáo tuyết",
        mota: "Cáo tuyết sống ở Bắc Cực, có bộ lông trắng để thích nghi với môi trường lạnh giá.",
        anh: "./images/cao/cao1.webp",
        gallery: [
            "./images/cao/cao1.webp",
            "./images/cao/cao2.webp",
            "./images/cao/cao3.webp",
            "./images/cao/cao4.webp"
 
        ]
    },
    {
        ten: "Cú mèo",
        mota: "Cú mèo là loài chim săn mồi hoạt động chủ yếu vào ban đêm với đôi mắt rất tinh.",
        anh: "./images/cu/cu1.webp",
        gallery: [
            "./images/cu/cu1.webp",
            "./images/cu/cu2.webp",
            "./images/cu/cu3.webp",
            "./images/cu/cu4.webp"
        ]
    },
    {
        ten: "Tắc kè hoa",
        mota: "Tắc kè hoa có khả năng đổi màu da để ngụy trang và giao tiếp.",
        anh: "./images/tackehoa/tacke1.webp",
        gallery: [
            "./images/tackehoa/tacke1.webp",
            "./images/tackehoa/tacke2.webp",
            "./images/tackehoa/tacke3.webp",
            "./images/tackehoa/tacke4.webp"
          
        ]
    },
    {
        ten: "Rái cá",
       mota: "Rái cá là loài động vật sống dưới nước, thông minh và rất nhanh nhẹn.",
        anh: "./images/raica/raica1.webp",
        gallery: [
            "./images/raica/raica1.webp",
            "./images/raica/raica2.webp",
            "./images/raica/raica3.webp",
            "./images/raica/raica4.webp"
      
        ]
    },
    {
        ten: "Nhím gai",
        mota: "Nhím gai có lớp gai nhọn trên cơ thể để tự vệ khi gặp nguy hiểm.",
        anh: "./images/nhim/nhim1.webp",
        gallery: [
            "./images/nhim/nhim1.webp",
            "./images/nhim/nhim2.webp",
            "./images/nhim/nhim3.webp",
            "./images/nhim/nhim4.webp"
        
        ]
    }
];

const animalListDiv = document.getElementById('animalList');
if (animalListDiv) {
    animals.forEach(animal => {
        const card = document.createElement('div');
        card.className = 'animal-card';
        card.innerHTML = `
            <img src="${animal.anh}" alt="${animal.ten}">
            <h3>${animal.ten}</h3>
        `;
        card.onclick = function() {
            localStorage.setItem('selectedAnimal', JSON.stringify(animal));
            window.location.href = 'detail.html';
        };
        animalListDiv.appendChild(card);
    });
}