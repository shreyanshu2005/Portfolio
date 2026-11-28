# Shreyanshu Kunwar | Data Science Portfolio

I’m pursuing an Integrated M.Tech in Computer Science and Engineering at VIT Bhopal University, specializing in Data Science. During my AI/ML engineering internship at IIT Jodhpur, I worked on a question that runs through several of my projects: how well does a model hold up when you test it on data from a later period?

This repository contains my personal portfolio website. It brings together my projects, research, internship experience, and [résumé](./Shreyanshu_Kunwar_Resume.pdf).

## Selected projects

| Project | What I worked on | Explore |
| --- | --- | --- |
| Bengaluru Traffic Intelligence Platform | Our team analyzed 298,000+ Bengaluru traffic violation records and used HDBSCAN to identify hotspots for enforcement planning. | [Code](https://github.com/shreyanshu2005/Gridlock_HACKEARTH) · [Demo](https://btip-whilefalse.netlify.app/) |
| Kavach Care | Built an elder-safety prototype that uses YOLO and OpenCV to detect falls and fire, capture an image, and alert family members through WhatsApp. | |
| flexyAdd | Turned Android UPI notifications into categorized transactions and tracked loans to friends separately from daily spending. | [Code](https://github.com/shreyanshu2005/flexyAdd) · [Demo](https://flexyadd.onrender.com/app/) |
| PharmLink | Combined appointment booking with a RAG assistant that retrieves and cites passages from medical PDFs. | [Code](https://github.com/shreyanshu2005/Pharmlink) · [Demo](https://pharmlink-ccgs.vercel.app/) |
| QBEAST-DL | Used a CNN-LSTM to forecast the next closing price for Indian equities, with monthly retraining and five trading signal classes. | [Code](https://github.com/shreyanshu2005/Stock-prediction-using-CNN-LSTM) · [Demo](https://stock-prediction-using-cnn-lstm-qwsiksndgkdqzwxfahenrd.streamlit.app/) |
| QBEAST AI | Evaluated support vector regression forecasts using walk-forward backtesting and compared three capital allocation strategies in NautilusTrader. | [Code](https://github.com/shreyanshu2005/Stock-prediction-using-SVR) |

## Run the portfolio locally

The site uses HTML, CSS, and vanilla JavaScript. From the directory containing `index.html`, start a local server with Python:

```bash
python -m http.server 8000
```

Open [localhost:8000](http://localhost:8000) in your browser.

## Update the portfolio

| File | What to edit |
| --- | --- |
| `app.js` | Project descriptions, repository and demo links, and content for each portfolio section |
| `index.html` | Page title and shared page layout |
| `style.css` | Typography, colors, and layout |
| `theme.js` | Light and dark theme behavior |
| `assets/` | Portrait, project images, and certificates |
| `Shreyanshu_Kunwar_Resume.pdf` | Downloadable résumé |
