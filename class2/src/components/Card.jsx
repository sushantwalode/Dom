import React from 'react';
const Card = ()=>{
  return (
    <div className="bg-white border-2 border-white p-2 rounded-[30px] shadow-lg ">
      {/* top bagckground*/}
      <div className='w-[400px] h-[200px] relative bg-[url(https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8bmF0dXJlfGVufDB8fDB8fHww)] bg-cover rounded-2xl ' >
        <button className='absolute top-4 right-4 bg-blue-400 px-3 py-1 rounded-full text-sm shadow font-bold w-fit cursor-pointer active:bg-blue-100 active:scale-94' >Follow +</button>
        <div className='absolute bottom-[-40px] left-4 w-24 h-24 border-4 border-white rounded-full ' >
          <img className='w-full h-full rounded-full object-cover' src='https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cHJvZmlsZSUyMHBpY3R1cmV8ZW58MHx8MHx8' alt='profile' />
        </div>

         </div>
              {/* Text section */}
      <div className="px-5 mt-5 py-4">
        <h2 className="text-lg font-bold">Jhonny GF</h2>

        <p className="text-sm text-gray-500 mt-1">
          Product Designer who focuses on simplicity & usability.
        </p>

         {/* Stats */}
        <div className="flex justify-between mt-5">
          <div>
            <p className="font-semibold">72.9K</p>
            <p className="text-xs text-gray-500">Likes</p>
          </div>

            <div>
            <p className="font-semibold">828</p>
            <p className="text-xs text-gray-500">Posts</p>
          </div>

          <div>
            <p className="font-semibold">342.9K</p>
            <p className="text-xs text-gray-500">Views</p>
          </div>
        </div>
      </div>

       {/* Bottom icons */}
      <div className="flex justify-around py-3 border-t text-gray-500">
        <span>📷</span>
        <span>❌</span>
        <span>🌐</span>
      </div>
      
    </div>
  );
}
export default Card