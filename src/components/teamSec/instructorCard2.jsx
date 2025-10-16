import { Link } from 'react-router-dom';
import clsx from 'clsx'

import { Plus } from '@phosphor-icons/react';
import { socialData } from '../../Data';
import TitleComponent from '../titleComponent/titleComponent';

const InstructorCard2 = ({ data, className }) => {
    return (
        <div className={clsx(className, "duration-300 group hover:-translate-y-2.5")}>
            <Link to={`/team-detail/${data.id}`}>
                <img src={data.img} alt="" />
            </Link>
            <div className="flex justify-between items-center mt-6">
                <div>
                    <TitleComponent type='h6' className='text-black !font-bold'>{data.name}</TitleComponent>
                    <TitleComponent size='base-medium' className='text-bodyColor xl:mt-2.5 mt-1.5'>{data.designation}</TitleComponent>
                </div>
                <div className="relative duration-300 group/share hover:scale-y-100">
                    <div className="flex justify-center items-center xl:size-16 lg:size-12 md:size-14 size-12 bg-lightPink100 rounded cursor-pointer">
                        <Plus className='text-primary' weight='bold' size={24} />
                    </div>
                    <div className="absolute bottom-0 left-0 origin-bottom scale-y-0 duration-300 group-hover/share:scale-y-100">
                        <ul className="overflow-hidden rounded">
                            {socialData.slice(0, 3).map((item, index) => (
                                <li key={index} className="border-b-1 last:border-b-0 border-b-solid boder-b-whiteShade">
                                    <Link to={item.path} className="flex justify-center items-center xl:size-16 lg:size-12 md:size-14 bg-primary duration-300 hover:bg-primaryDark">
                                        <item.icon className='text-white' size={24} />
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default InstructorCard2
