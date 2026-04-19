import { useEffect, useState } from "react";
import { getAnswesByUserId } from "../../service/answersServices";
import { getListTopic } from "../../service/topicServices";
import { Link } from "react-router-dom";
import "./Answers.css"

function Answers() {

  const [dataAnswer, setDataAnswer] = useState([])

  const fettchApi = async () =>{
    const answersByUserId = await getAnswesByUserId();
    const topics = await getListTopic();
    console.log(answersByUserId)

    let result = [];
    for(let i = 0; i < answersByUserId.length; i++) {
      result.push({
        ...topics.find(item => item.id == answersByUserId[i].topicId),
        ...answersByUserId[i]
      });
    }
    setDataAnswer(result)
    console.log(result)
  }

  

  useEffect(() => {
    fettchApi();
  }, [])

  console.log(dataAnswer)

  return (
    <>
      <div className="answers">
        <h2>Danh sách bài đã luyện tập</h2>

        {dataAnswer.length > 0 && (
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Tên chủ đề</th>
                <th></th>
              </tr>
            </thead>
            <tbody>   
              {dataAnswer.map(item => (
                <tr key={item.id}>
                  <td>{item.id}</td>
                  <td>{item.name}</td>
                  <td>
                    <Link to={`/result/${item.id}`}>Xem chi tiết</Link>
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

export default Answers;