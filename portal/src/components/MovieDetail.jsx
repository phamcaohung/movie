import axios from 'axios';
import dayjs from 'dayjs';
import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom';
import Grid from '@mui/material/Grid';
import { CustomChip } from './CustomStyle';
import { API_URL } from '../../filterData';


const MovieDetail = () => {
    const { id } = useParams()
    const navigate = useNavigate()
    const [movie, setMovie] = useState({
        title: "",
        poster: "",
        fullplot: "",
        released: "",
        category: [],
        type: ""
    })
    useEffect(() => {
        if (id)
            axios.get(`${API_URL}/${id}`)
                .then(res => setMovie(res.data))
                .catch(e => console.log(e.message))
    }, [id])

    return (
        <div className="bg-[#111827] text-white pb-20 h-[850px]">
            <div className="pt-6">
                <Grid
                    container
                    paddingX={10}
                    paddingTop={5}
                    spacing={10}
                    alignItems={"center"}
                >
                    <Grid size={5}>
                        <h1 className="font-bold text-3xl text-gray-100 mb-8 text-center">
                            {movie?.title}
                        </h1>
                        <div className='rounded-lg w-full'>
                            <div className='flex justify-center bg-white/10'>
                                <img
                                    src={movie?.poster}
                                    alt=""
                                />
                            </div>
                        </div>

                        <div className='bg-[#1F2937] w-full'>
                            <p className='p-8 pt-3 text-gray-300 text-lg'>
                                {movie?.fullplot}
                            </p>
                        </div>
                    </Grid>

                    <Grid size={7} paddingLeft={20}>
                        <div className='flex items-center'>
                            <h4 className="font-semibold text-3xl flex justify-center pr-5">
                                Category:
                            </h4>
                            <>
                                {movie?.category.map((item, index) => (
                                    <div 
                                        key={index} 
                                        onClick={() => navigate(`/?category=${item}`)} 
                                        className='cursor-pointer'
                                    >
                                        <CustomChip name={item}/>
                                    </div>
                                ))}
                            </>
                        </div>

                        <h4 className='text-3xl font-semibold mt-10'>
                            Type: {movie.type}
                        </h4>

                        <h4 className='text-3xl font-semibold mt-10'>
                            Release Date: {dayjs(movie.released).format("D MMMM YYYY")}
                        </h4>
                    </Grid>
                </Grid>
            </div>
        </div>
    )
}

export default MovieDetail
