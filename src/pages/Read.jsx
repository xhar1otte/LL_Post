import React from "react";
import { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import * as R from "../styles/styledRead";

const Read = ({ dataList }) => { //props로 dataList 받기
  const navigate = useNavigate(); //훅, 페이지 이동
  const { postId } = useParams(); //훅, url에서 postId 꺼내기

  const goBack = () => { //뒤로가기 함수
    navigate(`/`);
  };

  const post = postId //postId가 있으면 실행
    ? dataList.find((item) => item.postId === parseInt(postId)) //datalist에서 해당 글 찾기, postId는 문자열이므로 parseInt로 숫자 변환
    : null; 

  return (
    <R.Container>
      <R.Header> 
        <img
          src={`${process.env.PUBLIC_URL}/images/likelion_logo.png`}
          alt="logo"
        />
        <hr />
      </R.Header>
      <R.Body>
        <R.BackBtn onClick={goBack}>
          <img
            src={`${process.env.PUBLIC_URL}/images/backBtn.svg`}
            alt="back"
            width="30px"
          />
        </R.BackBtn>
        <R.Content>
          <R.Title>
            <div>{post && post.title}</div> <hr />
          </R.Title>
          <R.ContentBox>
            <R.Date>{post && post.date}</R.Date>
            <R.Text>{post && post.content}</R.Text>
          </R.ContentBox>
        </R.Content>
        <R.DeleteBtn>삭제하기</R.DeleteBtn>
      </R.Body>
    </R.Container>
  );
};

export default Read;
