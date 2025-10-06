import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { searchWeatherFunction } from "../../features/weatherSlice";
import SearchBar from "../SearchBar/SearchBar";
import WeatherContent from "../WeatherContent/WeatherContent";

const Main = () => {
  const [searchText, setSearchText] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const dispatch = useDispatch();
  const weatherData = useSelector((state) => state?.weather?.weather?.data);

  // for showing data at first render
  useEffect(() => {
    setIsLoading(true);
    const payload = "Delhi";
    dispatch(searchWeatherFunction(payload)).then((data) => {
      if (data?.payload?.status === 200) {
        setIsLoading(false);
      }
    });
  }, []);

  // submitting api call here
  const handleSubmit = () => {
    setIsLoading(true);
    const city = searchText;
    const payload = city;
    dispatch(searchWeatherFunction(payload)).then((data) => {
      if (data?.payload?.status === 200) {
        setIsLoading(false);
      }
    });
    setSearchText("");
  };

  // submit api call here through enter
  const searchViaEnter = (event) => {
    if (event?.key === "Enter") {
      handleSubmit();
    }
  };

  return (
    <div className="main">
      <SearchBar
        searchText={searchText}
        setSearchText={setSearchText}
        handleSubmit={handleSubmit}
        searchViaEnter={searchViaEnter}
      />

      {!weatherData?.message ? (
        <WeatherContent weatherData={weatherData} isLoading={isLoading} />
      ) : (
        <h2
          style={{
            fontFamily: "Poppins",
            fontWeight: "500",
            fontSize: "3rem",
            color: "",
          }}
        >
          {weatherData?.message}
        </h2>
      )}
    </div>
  );
};

export default Main;
