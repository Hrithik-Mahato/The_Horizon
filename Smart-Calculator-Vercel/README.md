# Smart Calculator

Ek hi Python function se terminal aur web dono par calculation karo. Pehle **20 + 30** try karo. Phir **API details** kholo. Browser ne kya bheja aur Python ne kya return kiya, dono wahin dikhenge.

## 1. GitHub se Vercel par deploy karo

1. ZIP extract karo. Jis folder mein `app.py`, `main.py`, `requirements.txt` aur `static/` saath dikhte hain, woh project root hai.
2. GitHub par apni repository mein us folder ke **contents** upload ya push karo. `static/` folder ka structure same rakho. Sirf ZIP upload karne par Vercel ko Python files nahi milengi.
3. [Vercel New Project](https://vercel.com/new) kholo. GitHub repository ke saamne **Import** select karo. Repo list mein missing ho to **Adjust GitHub App Permissions** se us repo ka access do.
4. **Root Directory** check karo. Agar files seedhe repo mein hain toh default rakho. Agar Mission100 jaise bade repo mein calculator ek subfolder hai, toh `app.py` wala subfolder select karo. **Framework Preset** mein **FastAPI** check karo.
5. Install, Build aur Output ki settings default chhodo. Koi API key ya environment variable zaroori nahi hai. **Deploy** dabao.
6. Build successful hone par deployment URL kholo. **Calculate** dabao. Screen par `50` aur **API details** mein `HTTP 200` aana chahiye. Phir division select karke second number `0` karo. Is baar `Cannot divide by zero` aur `HTTP 400` aayega.

Agar page khulta hai lekin answer nahi aata, **API details** mein status dekho. Vercel mein build fail hua ho toh Build Logs dekho. Request fail ho toh Runtime Logs mein `/api/calculate` dekho.

## 2. Ek calculation ko follow karo

| Step | Kahan dekhein | Kya hota hai |
| --- | --- | --- |
| 1 | `static/index.html` | Form se do numbers aur operator milte hain. CSS page ko style karti hai. |
| 2 | `static/script.js` | Submit par `fetch()` ek HTTP request bhejta hai. |
| 3 | `app.py` | FastAPI `POST /api/calculate` ko `calculate_api()` tak pahunchata hai. |
| 4 | `main.py` | `calculate(20, "+", 30)` answer return karta hai. |
| 5 | `app.py` aur `static/script.js` | Python JSON response bhejta hai. JavaScript usme se `reply.result` lekar screen update karti hai. |

**API** yahan ek agreed rule hai. Kaunsa URL, kaunsa method, kaunsa input aur kaisa response milega. **FastAPI** Python ka web framework hai jisse humne ye rule implement kiya hai.

Browser ka request body

```json
{"a": 20, "op": "+", "b": 30}
```

Python ka response body

```json
{"result": 50.0}
```

JavaScript mein is number ka display `50` hai. Browser ke **F12 → Network → Fetch/XHR** mein **Calculate** dabane ke baad `calculate` request select karo. **Payload** aur **Response** tabs dekho. Isi data ko calculator ka **API details** section readable bana kar dikhata hai.

## 3. Terminal aur web ka farq

```bash
python3 main.py
```

Direct run par `__name__` ki value `"__main__"` hai. Isliye `main()` chalta hai, `input()` terminal se poochta hai aur `print()` terminal mein likhta hai.

```bash
python3 -c 'from main import calculate; print(calculate(20, "+", 30))'
```

Import ke waqt us file mein `__name__` ki value `"main"` hai. Isliye `main()` skip hota hai. Web app aur tests dono isi tarah `calculate` ko import karke apni values dete hain.

Web ke liye `app:app` ka pehla `app` file `app.py` ka naam hai. Doosra `app` us file ke andar `app = FastAPI()` wala object hai. Page kholne par `GET /` aata hai. Calculate dabane par `POST /api/calculate` aata hai.

## 4. Optional practice on Ubuntu / WSL

GitHub import ke liye ye local setup optional hai. Web version ke liye Python 3.10+ use karo. Is project ki `.python-version` file Vercel ke liye 3.12 select karti hai. Commands project root mein chalao.

```bash
python3 --version
python3 -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements.txt
python -m unittest -v
python -m uvicorn app:app --reload
```

Agar `python3 --version` mein 3.9 hai aur `python3.12` installed hai toh environment banane ke liye `python3.12 -m venv .venv` chalao. Ubuntu par venv missing ho toh matching `python3-venv` package install karo.

Browser mein [calculator](http://127.0.0.1:8000/) kholo. HTML ko double-click ya sirf VS Code Live Server se kholne par Python server start nahi hota. Server rokne ke liye terminal mein Ctrl+C dabao.

**Frontend ke bina API try karo.** Server chalta rehne do. Doosre WSL terminal mein ye command chalao.

```bash
curl -i http://127.0.0.1:8000/api/calculate \
  -H 'Content-Type: application/json' \
  -d '{"a":20,"op":"+","b":30}'
```

Agar browser address bar mein seedhe `/api/calculate` khologe toh GET request jayegi. Is endpoint par POST chahiye, isliye GET par 405 milna expected hai.

## 5. Tests ka role

- Original `test_main.py` mein 5 tests hain. Inputs aur expected answers test code ke andar likhe hue hain.
- Naya `test_sample.py` `sample_input.txt` se values padhta hai aur answer ko `expected_output.txt` se compare karta hai. Yeh chhatha test hai.
- Ye tests `python -m unittest -v` se chalte hain. Browser ki har calculation par tests run nahi hote. Is setup mein deployment ke waqt bhi inhe automatically run karne ka step add nahi kiya gaya hai.
- Request aane par `Calculation` input ka type check karta hai. `calculate()` zero division aur unknown operator ko reject karta hai. Yeh runtime validation hai.
- Calculator original Python `float` arithmetic use karta hai. Kuch decimals mein rounding dikh sakti hai. Original terminal exercise [README-CLI.md](README-CLI.md) mein hai.

## Baad mein padhna

Vercel ka GitHub App sirf un repositories ko dekh sakta hai jinka access tumne diya hai. Login verification tumhari identity check karta hai. Repository permissions batati hain ki Vercel kis code ko access kar sakta hai. Connected production branch par push se default settings mein naya deployment trigger hota hai.

[FastAPI deployment guide](https://vercel.com/docs/frameworks/backend/fastapi) · [GitHub integration](https://vercel.com/docs/git/vercel-for-github) · [Account verification](https://vercel.com/docs/two-factor-authentication)
