import Alert from "@mui/material/Alert"
import Grid from "@mui/material/Grid"
import TextField from "@mui/material/TextField"
import axios from "axios"
import { useEffect, useState } from "react"
import { useNavigate, useParams } from "react-router-dom"
import CheckIcon from '@mui/icons-material/CheckCircle';
import { mutate } from "swr";
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import dayjs from "dayjs"
import utc from "dayjs/plugin/utc";
import Select from "@mui/material/Select"
import OutlinedInput from "@mui/material/OutlinedInput"
import MenuItem from "@mui/material/MenuItem"
import Box from "@mui/material/Box"
import Chip from "@mui/material/Chip"
import InputLabel from "@mui/material/InputLabel"
import FormControl from "@mui/material/FormControl"
import { API_URL, CATEGORIES } from "../../filterData"
import { CustomChip } from "./CustomStyle"


dayjs.extend(utc);


const CreateMovie = () => {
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
    const [show, setShow] = useState(false)

    const handleChange = (key, value) => {
        setMovie(prev => ({
            ...prev,
            [key]: value
        }))
    }

    const handleDate = (date) => {
        const formatDate = dayjs(date).format('YYYY-MM-DD')
        setMovie((prev) => ({
            ...prev,
            released: formatDate
        }))
    }

    const handleSubmit = async (e) => {
        console.log("movie: ", movie);
        e.preventDefault()
        const data = { ...movie }
        delete data._id
        try {
            if (id)
                await axios.put(`${API_URL}/${id}`, data)
            else
                await axios.post(`${API_URL}/create`, data)
        } catch (e) {
            console.log(e.message)
        }
        setShow(true)
        await mutate(API_URL)
        navigate("/list-movies")
    }


    useEffect(() => {
        if (id)
            axios.get(`${API_URL}/${id}`)
                .then(res => setMovie(res.data))
                .catch(e => console.log(e.message))
    }, [id])

    return (
        <form onSubmit={handleSubmit}>
            <div
                className={`
                    fixed top-0 left-1/2 -translate-x-1/2 mt-5 transition-all duration-500
                    z-50 ${show ? 'translate-y-0 opacity-100' : '-translate-y-10 opacity-0'} 
                `}
            >
                <Alert
                    icon={<CheckIcon fontSize="large" />}
                    severity="success"
                    className="w-[600px] flex justify-center items-center"
                >
                    <div className="flex justify-center items-center">
                        <h3 className="text-2xl mr-5">
                            {id ? `Update Movie ( Id: ${id} ) Successfully` : 'Create Movie Successfully'}
                        </h3>
                        <button
                            className="py-2 px-5 rounded-xl bg-green-600 cursor-pointer"
                        >
                            <a className="text-2xl font-bold text-white">OK</a>
                        </button>
                    </div>
                </Alert>
            </div>
            <h1 className="text-5xl text-center font-bold mt-5">
                {id ? `Update Movie ${id}` : 'Create Movie'}
            </h1>
            <Grid
                container
                justifyContent={"center"}
                marginTop={5}
                alignItems={"center"}
                paddingX={30}
                spacing={10}
            >
                <Grid size={4} className="flex justify-end">
                    <img
                        src={movie?.poster}
                        alt=""
                        className="w-[200px] h-[200px]"
                    />
                </Grid>
                <Grid size={6}>
                    <TextField
                        label="Poster Url"
                        className="w-full"
                        value={movie?.poster}
                        onChange={(e) => handleChange("poster", e.target.value)}
                    />
                </Grid>
                <Grid size={5}>
                    <TextField
                        label="Title"
                        className="w-full"
                        value={movie?.title}
                        onChange={(e) => handleChange("title", e.target.value)}
                    />
                </Grid>
                <Grid size={5}>
                    <TextField
                        label="Fullplot"
                        className="w-full"
                        value={movie?.fullplot}
                        onChange={(e) => handleChange("fullplot", e.target.value)}
                    />
                </Grid>
                <Grid size={4}>
                    <LocalizationProvider dateAdapter={AdapterDayjs}>
                        <DatePicker
                            value={dayjs.utc(movie.released)}
                            onChange={handleDate}
                            label="Released"
                        />
                    </LocalizationProvider>
                </Grid>
                <Grid size={4}>
                    <FormControl className="w-full" >
                        <InputLabel>Category</InputLabel>
                        <Select
                            multiple
                            value={movie.category}
                            onChange={(e) => handleChange("category", e.target.value)}
                            input={<OutlinedInput label="Category" />}
                            renderValue={(selected) => (
                                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                                    {selected.map((value) => (
                                        <CustomChip key={value} name={value}/>
                                    ))}
                                </Box>
                            )}
                            sx={{
                                ".MuiInputBase-root": {
                                    color: "red"
                                }
                            }}
                        >
                            {CATEGORIES.map((name) => (
                                <MenuItem
                                    key={name}
                                    value={name}
                                >
                                    {name}
                                </MenuItem>
                            ))}
                        </Select>
                    </FormControl>
                </Grid>
                <Grid size={4}>
                    <FormControl className="w-full">
                        <InputLabel>Type</InputLabel>
                        <Select
                            className="w-full"
                            value={movie.type}
                            label="Type"
                            onChange={(e) => handleChange("type", e.target.value)}
                        >
                            <MenuItem value={"Movie"}>Movie</MenuItem>
                            <MenuItem value={"Series"}>Series</MenuItem>
                        </Select>
                    </FormControl>
                </Grid>

            </Grid>
            <div className="flex justify-center mt-10">
                <button className="bg-lime-100 py-5 px-10 rounded-xl hover:bg-cyan-100 cursor-pointer">
                    <a className="text-2xl font-bold">{id ? `UPDATE MOVIE ${id}` : 'CREATE MOVIE'}</a>
                </button>
            </div>
        </form>
    )
}

export default CreateMovie