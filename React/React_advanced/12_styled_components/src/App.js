import React from 'react'
import styled from 'styled-components'

// Styled component
const Button = styled.button`
  background-color: ${(props) => (props.primary ? 'blue' : 'gray')};
  color : white;
  padding : 10px 20px;
  margin : 10px;c
  border: none;
  border-radius: 5px;
  font-size: 16px;
  cursor: pointer;

  &:hover {
    background-color : ${(props) => (props.primary ? 'darkblue' : 'darkgray')};
  }
  `;

const Box = styled.div`
  width: 100px;
  height: 100px;
  background-color: ${(props) => props.bg || 'tomato' };
  `;


const App = () => {
  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <Button primary>Primary Button</Button>
      <Button>Secondary Button</Button>

      <Box bg="lightblue"/>
    </div>
  )
}

export default App;
