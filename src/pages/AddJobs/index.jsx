import { Input, Button,} from "antd";
import Head from "../../components/Head";
import { useState } from "react";

import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./adduser.css";

const { TextArea } = Input;

const Addjob = () => {
  const navigate = useNavigate();

  const [user, SetUser] = useState({
    title: "",
    company: "",
    catagory: "",
    address: "",
  });

  const onTitleChange = e => {
    SetUser({ ...user, name: e.target.value });
  };
  const onCompanyChange = e => {
    SetUser({ ...user, age: e.target.value });
  };
   const onCatagoryChange = e => {
    SetUser({ ...user, age: e.target.value });
  };
  const onAddressChange = e => {
    SetUser({ ...user, address: e.target.value });
  };
  const onClick = async () => {
    await axios.post("http://localhost:4000/jobs", user);
    navigate("/");
  };
 
  
  return (
    <>
     <Head/>
      <div className="add-user">
        <div className="input">
          <label>Title</label>
          <Input onChange={onTitleChange} />
        </div>
        <div className="input">
          <label>Company</label>
          <Input onChange={onCompanyChange} />
        </div> <div className="input">
          <label>Company</label>
          <Input onChange={onCatagoryChange} />
        </div>
        <div className="input">
          <label>Catagory</label>
          <TextArea row={5} onChange={onAddressChange} />
        </div>
 
        <div className="btn">
          <Button onClick={onClick}>AddJobs</Button>
        </div>
      </div>
    </>
  );
};
export default Addjob;