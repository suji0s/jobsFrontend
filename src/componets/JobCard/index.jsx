import "./card.css";

const JobCard = ({ title,company,category,location }) => {



  return (
  <div className="user-card">
       <p>
        <span className="key">Title:</span> <span>{title}</span>
      </p>
      <p>
        <span className="key">Company:</span> <span>{company}</span>
      </p>
      <p>
        <span className="key">Catagory:</span> <span>{category}</span>
      </p>
       <p>
        <span className="key">Location:</span> <span>{location}</span>
      </p>
  </div>
  );
};