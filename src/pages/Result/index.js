import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getAnswer } from "../../service/answersServices";
import { getListQuestion } from "../../service/questionsServices";
import "./Result.css";

function Result() {

  const params = useParams();
  const [dataResult, setDataResult] = useState([]);

  useEffect(() => {
    const fetchApi = async () => {
      const dataAnswer = await getAnswer(params.id);
      const dataQuestion = await getListQuestion(dataAnswer.topicId);
      console.log(dataAnswer.answer);
      console.log(dataQuestion);

      let resultFinal = [];
      for(let i = 0; i < dataQuestion.length; i++) {
        resultFinal.push({
          ...dataQuestion[i],
          ...dataAnswer.answer.find(item => item.questionId == dataQuestion[i].id)
        });
      }
      console.log(resultFinal)
      setDataResult(resultFinal)
    }
    fetchApi();
  }, [])

  return (
    <>
      <h1>kết quả:</h1>
      <div className="answer__list">
        {dataResult.map((item, index) => (
          <div className="answer__item" key={index}>
            <div className="form-quiz__item" key={item.id}>
              <p>
                Câu {index + 1}: {item.question}
              </p>
              {item.correctAnswer == item.answer ? (
                <span className="result__tag result__tag--true">
                  Đúng
                </span>
              ) : (
                <span className="result__tag result__tag--false">
                  Sai
                </span>
              )}
              {item.answers.map((itemAns, indexAns) => {
                let className = "";
                let checked = false;

                if (item.answer == indexAns) {
                  checked = true;
                  className = "result__item--selected";
                }

                if (item.correctAnswer == indexAns) {
                  className += " result__item--result";
                }

                return (
                  <div className="result__answer" key={indexAns}>
                    <input type="radio" checked={checked} disabled />
                    <label className={className}>{itemAns}</label>
                  </div>
                )
              })}
            </div>
          </div>
        ))}
      </div>
    </>
  )
}

export default Result;