import { Link } from "react-router-dom";
import "./Topic.css";
import { useEffect, useState } from "react";
import { getListTopic } from "../../service/topicServices";

function Topic() {

  const [topic, setTopic] = useState([]);

  const fettchApi = async () =>{
      const response = await getListTopic();
      setTopic(response);
    }
  
    useEffect(() => {
      fettchApi();
    }, [])
  
  return (
    <>
      <div className="topic">
        <h2>
          Danh sách chủ đề
        </h2>

        {topic.length > 0 && (
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Tên chủ đề</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {topic.map(item => (
                <tr key={item.id}>
                  <td>{item.id}</td>
                  <td>{item.name}</td>
                  <td>
                    <Link to={`/quiz/${item.id}`}>Làm bài</Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </>
  )
}

export default Topic;