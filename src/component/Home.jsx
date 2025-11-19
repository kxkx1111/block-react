import React, { useEffect, useReducer, useState } from 'react'
import { Container,Row, Col } from 'react-bootstrap'
import Blog from './Blog'
import {reducer,initialState} from '../reducer'
import { api } from '../api'
import { ActionType } from '../reducer/ActionTypes'
import { HashLoader } from 'react-spinners'
const Home = () => {
    const [state,disPatch] = useReducer(reducer,initialState)
    const [isLoading ,setIsLoading] = useState(false)
        const fetchBlogs = async () => {
            setIsLoading(true)
            const res = await api.get('/blogs')
            .catch(e => console.log(e.message))
            disPatch({type : ActionType.FETCH_BLOGS , payload : res.data})
            setIsLoading(false)
        }
    useEffect(() => {
            fetchBlogs()
    },[])
  return (
   <Container fluid style={{
    marginTop : 50,
    marginLeft :50
   }}>
    
        <Row>
           {
            isLoading? <div className='w-full vh-100 d-flex flex-column align-items-center justify-content-center'>
                <HashLoader />
            </div> :
            state.blogs.map((blog) => (
                 <Col key={blog.id} xs md = "6" lg = "3" className='my-3'>
                <Blog blog ={blog}/>
            </Col>
            ))
           }
            
        </Row>
   </Container>
  )
}

export default Home