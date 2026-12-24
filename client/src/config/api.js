const fallback = process.env.NODE_ENV === 'development' ? 'http://localhost:5000/api' : '/api';
export const API_BASE_URL = (process.env.REACT_APP_API_URL || fallback).replace(/\/+$/, '');
