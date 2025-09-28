import React, { use } from 'react';

const Users = ({usersPromise}) => {
    const usersData = use(usersPromise)
    console.log(usersData)
    return (
        <div>
            <h1>This is Users</h1>
        </div>
    );
};

export default Users;