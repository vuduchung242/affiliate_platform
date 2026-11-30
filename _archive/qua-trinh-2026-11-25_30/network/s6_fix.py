from helper import load, save, rep
t = load("prd.md")
t = rep(t, "Căn cứ chi tiết nằm ở research D4, D6. Mục này không phải tư vấn pháp lý.",
        "Căn cứ chi tiết nằm ở research D4, D6, và ở mục D4, D5 của research mạng affiliate trực tiếp. Mục này không phải tư vấn pháp lý.")
save("prd.md", t); print("s6 ok")
