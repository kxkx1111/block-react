import { ActionType } from "./ActionTypes";


export const initialState = {
    blogs : [],
    blog : {},
}
export const reducer = (state, {type,payload}) => {
    switch(type) {
        case ActionType.FETCH_BLOGS: return {
            ...state,
            blogs : payload
        }
        case ActionType.SELECTED_BLOGS : return {
            ...state,
            blog : payload
        }
        case ActionType.ADD_BLOGS : return {
            ...state,
            blogs : [...state.blogs , payload]
        }
    }
}