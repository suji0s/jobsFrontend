import axios from "axios";
import { useEffect, useState } from "react";
import { Button } from "antd";
import { useNavigate } from "react-router-dom";
import Head from "../../components/Head";
import JobCard from "../../components/JobCard";

import "./home.css";
const Home = () => {
  const navigate = useNavigate();
  const [jobs, setJobs] = useState([]);
  const [category, setCategory] = useState("");

  const fetchJobs = async () => {
    const res = await axios.get("http://localhost:4000/jobs"(`/jobs${category ? `?category=${category}` : ""}`);
    setJobs(res.data);
  };

  useEffect(() => {
    fetchJobs();
  }, [category]);
   return(
      <div className="home">
      <Head>Home</Head>
      <div className="btn-div">
        <Button
          onClick={() => navigate("/add-jobs")}
          style={{ backgroundColor: "blue", color: "black" }}
        >
          AddJob
        </Button>
      </div>
      <div className="user-container">
        {users.map(item => {
          return (
            <JobCard
              title={item.title}
              company={item.company}
              catogory={item.catagory}
              loction={item.location}
            />
          );
        })}
      </div>
      <Footer/>
    </div>
  );
};
export default Home;
