import { Card } from 'antd';
import { IoPersonOutline } from "react-icons/io5";
import { IoLocationOutline } from "react-icons/io5";
import { CiSettings } from "react-icons/ci";
import { CiEdit } from "react-icons/ci";
import { AiOutlineDelete } from "react-icons/ai";
import { Input, Space } from 'antd';
import { Button } from 'antd';
import { FiPlus } from "react-icons/fi";


const { Search } = Input;

const Home = () => {

    const data = [
        {
            fullname: "Aniket Harkar",
            address: "santacruz-East,Mumbai",
            education: "BE-IT",
            edit: true,
            delete: true
        },
        {
            fullname: "Aniket Harkar",
            address: "santacruz-East,Mumbai",
            education: "BE-IT",
            edit: true,
            delete: true
        },
        {
            fullname: "Aniket Harkar",
            address: "santacruz-East,Mumbai",
            education: "BE-IT",
            edit: true,
            delete: true
        },
        {
            fullname: "Aniket Harkar",
            address: "santacruz-East,Mumbai",
            education: "BE-IT",
            edit: true,
            delete: true
        },
        {
            fullname: "Aniket Harkar",
            address: "santacruz-East,Mumbai",
            education: "BE-IT",
            edit: true,
            delete: true
        },
        {
            fullname: "Aniket Harkar",
            address: "santacruz-East,Mumbai",
            education: "BE-IT",
            edit: true,
            delete: true
        },
        {
            fullname: "Aniket Harkar",
            address: "santacruz-East,Mumbai",
            education: "BE-IT",
            edit: true,
            delete: true
        }
    ]


    return (
        <>
            <h1></h1>
            <div className="container-fluid p-3">
                <div className="row pb-4 d-flex justify-content-between">
                    <div className="col-6">
                        <Search
                            placeholder="input search text"
                            allowClear
                            enterButton="Search"
                            size="large"
                            onSearch={() => { }}
                        />
                    </div>
                    <div className="col-1 text-center">
                        <div>
                            <Button type="primary" className="fs-3 py-3">
                                <FiPlus />
                            </Button>
                        </div>
                    </div>
                </div>
                <div className="row">
                    {data.length != 0 && data.map(item => (
                        <>
                            <div className="col-4 px-3 py-2">
                                <Card bodyStyle={{ padding: 0, overflow: 'hidden' }}>
                                    <div className="row ">
                                        <div className="col-4 border border-1 d-flex justify-content-center align-item-center p-3">
                                            <div className="border border-1 fs-1 px-4 py-2 rounded rounded-circle " ><IoPersonOutline /></div>
                                        </div>
                                        <div className="col-8 d-flex align-items-center ">
                                            <div className="row ">
                                                <div className="col-12 fs-6">{`Name : ${item.fullname}`}</div>
                                                <div className="col-12 fs-6">{`Education : ${item.education}`}</div>
                                                <div className="col-12 fs-6"><IoLocationOutline />{` : ${item.address}`}</div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="row  text-center fs-4">
                                        <div className="col-4 border border-1 "><CiSettings /></div>
                                        <div className="col-4 border border-1"><CiEdit /></div>
                                        <div className="col-4 border border-1"><AiOutlineDelete /></div>
                                    </div>
                                </Card>
                            </div>
                        </>
                    ))}
                </div>
            </div>
        </>
    )
}

export default Home;