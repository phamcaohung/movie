import { Listbox, ListboxButton, ListboxOption, ListboxOptions, Transition } from "@headlessui/react";
import { Chip, FormControl, styled, TextField } from "@mui/material";
import ClearIcon from '@mui/icons-material/Clear';
import UnfoldMoreIcon from '@mui/icons-material/UnfoldMore';
import { Fragment } from "react";


export const CustomTextField = styled(TextField)({
    "& label": { color: "white" },
    "& label.Mui-focused": { color: "white" },
    "& .MuiOutlinedInput-root": {
        "& fieldset": { borderColor: "white" },
        "&:hover fieldset": { borderColor: "white" },
        "&.Mui-focused fieldset": { borderColor: "white" },
    },
    "& .MuiInputBase-root": {
        color: "white",
    },
})

export const CustomFormControl = styled(FormControl)({
    "& label": { color: "white" },
    "& .MuiOutlinedInput-root": {
        "&.Mui-focused fieldset": { borderColor: "white" },
        "& fieldset": { borderColor: "white" },
        "&:hover fieldset": { borderColor: "inherit" },
    },
    "& .MuiInputBase-root": {
        color: "white",
    },
    "& .MuiInputLabel-root": {
        "&.Mui-focused": { color: "white" },
    },
})

export const CustomListBox = ({
    value,
    initial,
    onChange,
    title,
    clearOption,
}) => {
    return (
        <Listbox
            value={value}
            onChange={onChange}
        >
            {({ open }) => (
                <>
                    <div className="relative h-full w-72">
                        <ListboxButton
                            className="h-14 relative w-full cursor-default rounded-md py-1.5 pl-4 
                                    text-left text-white border shadow-sm">
                            {value ? (
                                <h3 className={`ml-3 block truncate font-bold text-xl`}>
                                    {value}
                                </h3>
                            ) : (
                                <h3 className="text-white text-xl">{title}</h3>
                            )}
                            <span className="pointer-events-none absolute inset-y-0 right-0 ml-3 flex items-center pr-2">
                                <UnfoldMoreIcon className="h-5 w-5 text-gray-400" aria-hidden="true" />
                            </span>
                        </ListboxButton>

                        <Transition
                            show={open}
                            as={Fragment}
                            leave="transition ease-in duration-100"
                            leaveFrom="opacity-100"
                            leaveTo="opacity-0"
                        >
                            <ListboxOptions className="absolute z-10 mt-1 max-h-56 w-full overflow-auto rounded-md bg-white py-1 text-base shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none">
                                {initial.map((person) => (
                                    <ListboxOption
                                        key={person}
                                        className={({ active }) =>
                                            `${active && 'bg-[#111827] text-white'}
                                            relative cursor-default select-none py-2 pl-3 pr-9 text-base font-semibold text-black`
                                        }
                                        value={person}
                                    >
                                        {({ active }) => (
                                            <>
                                                <div className="flex items-center">
                                                    <h3 className='font-semibold text-xl ml-3 block truncate'>
                                                        {person}
                                                    </h3>

                                                    {person === value &&
                                                        <span
                                                            className={
                                                                `${active && 'bg-[#111827] text-white'}
                                                                absolute inset-y-0 right-0 flex items-center pr-4`
                                                            }
                                                        >
                                                            <ClearIcon
                                                                className="cursor-pointer"
                                                                sx={{ fontSize: "30px" }}
                                                                onClick={(e) => {
                                                                    e.stopPropagation()
                                                                    clearOption()
                                                                }}
                                                            />
                                                        </span>
                                                    }
                                                </div>
                                            </>
                                        )}
                                    </ListboxOption>
                                ))}
                            </ListboxOptions>
                        </Transition>
                    </div>
                </>
            )}
        </Listbox>
    )
}

export const CustomListBoxSort = ({
    value,
    initial,
    onChange,
    title,
    clearOption,
    type
}) => {
    return (
        <Listbox
            value={value}
            onChange={onChange}
        >
            {({ open }) => (
                <>
                    <div className="relative h-full w-72">
                        <ListboxButton
                            className="h-14 relative w-full cursor-default rounded-md py-1.5 pl-4 
                                    text-left text-white border shadow-sm">
                            {value ? (
                                <h3 className={`ml-3 block truncate font-bold text-xl`}>
                                    {initial.find(item => item.value === value).name}
                                </h3>
                            ) : (
                                <h3 className="text-white text-xl">{title}</h3>
                            )}
                            <span className="pointer-events-none absolute inset-y-0 right-0 ml-3 flex items-center pr-2">
                                <UnfoldMoreIcon className="h-5 w-5 text-gray-400" aria-hidden="true" />
                            </span>
                        </ListboxButton>

                        <Transition
                            show={open}
                            as={Fragment}
                            leave="transition ease-in duration-100"
                            leaveFrom="opacity-100"
                            leaveTo="opacity-0"
                        >
                            <ListboxOptions className="absolute z-10 mt-1 max-h-56 w-full overflow-auto rounded-md bg-white py-1 text-base shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none">
                                {initial.map((person) => (
                                    <ListboxOption
                                        key={person}
                                        className={({ active }) =>
                                            `${active && 'bg-[#111827] text-white'}
                                            relative cursor-default select-none py-2 pl-3 pr-9 text-base font-semibold text-black`
                                        }
                                        value={person.value}
                                    >
                                        {({ active }) => (
                                            <>
                                                <div className="flex items-center">
                                                    <h3 className='font-semibold text-xl ml-3 block truncate'>
                                                        {person.name}
                                                    </h3>

                                                    {person === value &&
                                                        <span
                                                            className={
                                                                `${active && 'bg-[#111827] text-white'}
                                                                absolute inset-y-0 right-0 flex items-center pr-4`
                                                            }
                                                        >
                                                            <ClearIcon
                                                                className="cursor-pointer"
                                                                sx={{ fontSize: "30px" }}
                                                                onClick={(e) => {
                                                                    e.stopPropagation()
                                                                    clearOption()
                                                                }}
                                                            />
                                                        </span>
                                                    }
                                                </div>
                                            </>
                                        )}
                                    </ListboxOption>
                                ))}
                            </ListboxOptions>
                        </Transition>
                    </div>
                </>
            )}
        </Listbox>
    )
}

export const CustomChip = ({name}) => {
    return (
        <Chip
            label={name}
            sx={{
                backgroundColor: `#BDE0FE`,
                borderRadius: '10px',
                padding: '8px 10px',
                fontSize: '20px',
                fontWeight: "bold",
                marginTop: "5px",
                marginLeft: "10px",
                ":hover": {
                    backgroundColor: '#BDE0FE'
                }
            }}
        />
    )
}
