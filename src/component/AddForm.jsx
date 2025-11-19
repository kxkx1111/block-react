import React, { useReducer, useState } from 'react'
import { Button, Card, Col, Container, Row , Form } from 'react-bootstrap'
import { useForm } from 'react-hook-form'
import { v4 as uuidv4 } from 'uuid';
import {api} from '../api'
import { useNavigate } from 'react-router';
import { initialState, reducer } from '../reducer';
import { ActionType } from '../reducer/ActionTypes';


const AddForm = () => {
const {register, handleSubmit, watch, formState : {errors} } = useForm()
const [isLoading, setIsLoading] = useState(false)
const [state ,disPatch] = useReducer(reducer,initialState)
const usenavigate = useNavigate()
const onSubmit = async data => {
    setIsLoading(true)
    data = {id : uuidv4(), ...data }
    const res = await api.post('/blogs',data)
    disPatch ({type :ActionType.SELECTED_BLOGS ,payload :res.data})
    setIsLoading(false)
    usenavigate('/')
}
  return (
    
      <Container style={{
        marginTop : 100
      }}>
        <Row>
          <Col md = '8' className='mx-auto'>
          <Card>
            <Card.Header>
              Add Blogs
            </Card.Header>
            <Card.Body>
             <Form onSubmit={handleSubmit(onSubmit)}>
      <Form.Group className="mb-3" controlId="blod.id">
        <Form.Label> Title</Form.Label>
        <Form.Control type="text" placeholder="Enter Title" {...register("title",{required : true})} />
      </Form.Group>
      {errors.title && <p className='text-danger' role='alert'> Title is required</p>}
      <Form.Group className="mb-3" controlId="blog.description">
        <Form.Label>Description</Form.Label>
        <Form.Control as="textarea" rows={3} {...register("description", {required : true})} />
      </Form.Group>
        {errors.description && <p className='text-danger' role='alert'> description is required</p>}
      
      {
        isLoading ?       <Button type='submit' variant='dark' disabled> Add blogs</Button>
                  :       <Button type='submit' variant='dark'> Add blogs</Button>
      }
    </Form>
            </Card.Body>
          </Card>
          
          </Col>
        </Row>
      </Container>
    
  )
}

export default AddForm