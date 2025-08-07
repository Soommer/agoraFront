const isUserLogged = (): boolean =>{
    const token = localStorage.getItem('token');
    return token !== null;
}

export default isUserLogged;