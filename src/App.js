import { useEffect, useState } from "react";
import "./App.css";
import Time from "./components/time";

function App() {
  const citys = [
    { name: "القاهره", value: "Cairo" },
    { name: "الجيزه", value: "Giza" },
    { name: "المنصوره", value: "Mansoura" },
    { name: "اسوان", value: "Aswan" },
    { name: "الاقصر", value: "Luxor" },
  ];

  // 🟢 حالة لتخزين المدينة المختارة
  const [city, setCity] = useState("Cairo");

  // 🟢 حالة لتخزين مواقيت الصلاة
  const [timings, setTimings] = useState({});

  // 🔁 نجلب بيانات مواقيت الصلاة كل ما المدينة تتغير
  useEffect(() => {
    const fetchPray = async () => {
      try {
        const response = await fetch(
          `https://api.aladhan.com/v1/timingsByCity?city=${city}&country=Egypt`
        );
        const data = await response.json();
        console.log(data.data.timings); // نطبع للتأكد
        setTimings(data.data.timings); // نخزن المواعيد في الحالة
      } catch (error) {
        console.log("حدث خطأ:", error);
      }
    };
    fetchPray();
  }, [city]); // ← لو المدينة اتغيرت يرجع يجيب بيانات جديدة

  return (
    <>
      <div className="App">
        <div className="container">
          <div className="box">
            <div className="city">
              <div>
                <h1>المدينه</h1>
                <select
                  name="id"
                  value={city}
                  onChange={(e) => setCity(e.target.value)} // ← نحدث المدينة
                >
                  {citys.map((city) => (
                    <option key={city.value} value={city.value}>
                      {city.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <h1>التاريخ</h1>
                <h1>{new Date().toLocaleDateString("ar-EG")}</h1>
              </div>
            </div>

            <hr />

            {/* 🕌 نعرض مواعيد الصلاة لو اتحملت */}
            {timings.Fajr ? (
              <>
                <Time pray="الفجر" time={timings.Fajr} />
                <Time pray="الظهر" time={timings.Dhuhr} />
                <Time pray="العصر" time={timings.Asr} />
                <Time pray="المغرب" time={timings.Maghrib} />
                <Time pray="العشاء" time={timings.Isha} />
              </>
            ) : (
              <p>جاري تحميل مواقيت الصلاة...</p>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
