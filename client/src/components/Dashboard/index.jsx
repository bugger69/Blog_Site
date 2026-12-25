import React, { useState, useEffect } from "react";
import axios from "axios";
import { jwtDecode } from "jwt-decode";
import { useNavigate } from "react-router-dom";
import { Card, Button } from "react-bootstrap";

import SiteNavbar from "../UI/Navbar";

const Dashboard = () => {
  const [userData, setUserData] = useState({});
  const navigate = useNavigate();
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      const user = jwtDecode(token);
      if (!user) {
        localStorage.removeItem("token");
        navigate("/login");
      } else {
        // get all user blogs
        axios
          .get("http://localhost:5000/", {
            headers: {
              "Content-Type": "application/json",
              "x-access-token": token,
            },
          })
          .then((res) => {
            console.log(res);
            setUserData(res.data);
          })
          .catch((e) => console.log(e));
      }
    }
  }, [setUserData]);

  console.log(userData.userBlogs);
  return (
    <React.Fragment>
      <SiteNavbar />
        <h1>Your Blogs</h1> {/** fix this with fonts and all */}
        {userData.userBlogs ? (
          userData.userBlogs.map((blog) => {
            return<Card className="my-1 mx-2"><Card.Link className="mx-2" href={`http://localhost:3000/blogs/${blog._id}`}>{blog.title}</Card.Link></Card> ;
          })
        ) : (
          <Card.Title>Oops! You haven't written anything yet ''</Card.Title>
        )}
    </React.Fragment>
  );
};

export default Dashboard;
