# Portfólio Técnico — Fabiano Barros de Oliveira (`engfboliveira.github.io`)

Portfólio profissional de Engenharia Mecânica, Pesquisa, Desenvolvimento & Inovação (PD&I) e Simulação Computacional (CAD · FEA · CFD · DEM), publicado em **[https://engfboliveira.github.io/](https://engfboliveira.github.io/)**.

## Como adicionar novos projetos no futuro

A galeria de projetos foi construída de forma **100% modular** — não é necessário editar o `index.html`:

1. Crie uma nova subpasta em `assets/projects/<slug-do-novo-projeto>/` (sem espaços ou acentos) com a imagem de capa (`cover.jpg`) e demais imagens ou vídeos `.mp4` (H.264 `yuv420p`).
2. Abra `data/projects.js` e adicione um novo objeto ao array `window.PORTFOLIO_PROJECTS` seguindo o modelo dos projetos existentes (`categoryKey`: `"dem-cae"`, `"cad-mecanico"` ou `"pbr-digital"`).
3. Faça commit e push para a branch `main`.
