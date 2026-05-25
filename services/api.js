import axios from 'axios';

export const api  = axios.create({
    baseURL: 'https://stxeehttmiynyqaphapf.supabase.co/rest/v1',
    headers: {
        apikey: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InN0eGVlaHR0bWl5bnlxYXBoYXBmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzk3MzI2NjQsImV4cCI6MjA5NTMwODY2NH0._o9jbbu0h50mcyxSEFbWo3TTv-lfPDRlTJkaKMaAMHg",
        authorization: "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InN0eGVlaHR0bWl5bnlxYXBoYXBmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzk3MzI2NjQsImV4cCI6MjA5NTMwODY2NH0._o9jbbu0h50mcyxSEFbWo3TTv-lfPDRlTJkaKMaAMHg"
    }
})