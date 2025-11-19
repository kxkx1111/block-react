import React, { useEffect, useReducer } from 'react'
import { useParams } from 'react-router'
import {api} from '../api'
import { ActionType } from '../reducer/ActionTypes'
import { initialState, reducer } from '../reducer'
import { Card, Col, Container, Row } from 'react-bootstrap'

const BlogsDetail = () => {
    const {blogId} = useParams()
    const [state , disPatch] = useReducer(reducer ,initialState)
     const selectedBlog = async () => {
                const res = await api.get(`/blogs/${blogId}`) 
                disPatch({type : ActionType.SELECTED_BLOGS , payload : res.data})
            
            }
    useEffect(() => {
           selectedBlog()
    },[blogId])

  return (
    <div>
       <Container style={{
        marginTop : 100
       }}>
        <Row>
            <Col md = '8' className='mx-auto'>
            <Card>
                <Card.Header>
                    {state.blog.title}
                </Card.Header>
                <Card.Body>
                    {state.blog.description}
                </Card.Body>
            </Card>
            </Col>
        </Row>
       </Container>
    </div>
  )
}

export default BlogsDetail