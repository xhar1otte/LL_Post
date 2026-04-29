import React from "react";
import { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import * as W from "../styles/styledWrite";
import { useState } from "react";

const Write = ({ dataList }) => { //props로 dataList 받기
  const navigate = useNavigate(); //훅, 페이지 이동

  const [title, setTitle] = useState(""); //입력값 상태 관리
  const [content, setContent] = useState("");
  const date = new Date().toLocaleDateString();

  const goBack = () => { //뒤로가기 함수
    navigate(`/`);
  };

  const handleSubmit = () => { //작성하기 누르면
    if (!title || !content) { 
      alert("제목/내용을 입력하세요");
      return;
    }

    console.log("제목: ", title); //콘솔에 출력
    console.log("내용: ", content);
    console.log("날짜: ", date);
  }

  return (
    <W.Container>
      <W.Header>
        <img
          src={`${process.env.PUBLIC_URL}/images/likelion_logo.png`}
          alt="logo"
        />
        <hr />
      </W.Header>
      <W.Body>
        <W.BackBtn onClick={goBack}>
          <img
            src={`${process.env.PUBLIC_URL}/images/backBtn.svg`}
            alt="back"
            width="30px"
          />
        </W.BackBtn>
        <W.Content>
          <W.Title>
            <input type="text" placeholder="제목을 입력해주세요" value={title} onChange={(e) => setTitle(e.target.value)} /> <hr />
          </W.Title>
          <W.ContentBox>
            <W.Date>{date}</W.Date>
            <W.TextArea value={content} onChange={(e) => setContent(e.target.value)}/>
          </W.ContentBox>
        </W.Content>
        <W.SubmitBtn onClick={handleSubmit}>작성하기</W.SubmitBtn>
      </W.Body>
    </W.Container>
  );
};

export default Write;
