import React from "react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const FollowingerList = ({ show, setShow, followersList,name }) => {
  const navigate = useNavigate();

  return (
    <div>
      {show && (
        <div
          className="fixed inset-0 z-70 flex items-center justify-center backdrop-blur-md p-4"
          onClick={() => setShow(false)}
        >
          <div
            className="w-full max-w-sm shadow-[0_20px_50px_rgba(0,3,0,0.5),inset_0_2px_4px_rgba(255,255,255,0.08),inset_0_-4px_8px_rgba(0,0,0,0.4)] overflow-hidden animate-popup"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b bg-linear-to-r from-[#00d2e5] via-[#1fff06] to-[#adfc12] transition-colors duration-500 border-white/10">
              <h3 className="text-xl md:text-4xl font-medium text-[#271a50] tracking-tight">
                {name}
              </h3>
              <button
                onClick={() => setShow(false)}
                className="w-8 h-8 flex items-center justify-center rounded-4xl bg-[#111] hover:bg-red-500 text-slate-400 hover:text-black hover:cursor-pointer transition-all duration-200"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-4 w-4"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                    clipRule="evenodd"
                  />
                </svg>
              </button>
            </div>
            {/* List */}
            <div className="overflow-y-auto max-h-96 divide-y divide-white/5 scrollbar-thin scrollbar-thumb-slate-700 scrollbar-track-transparent">
              {followersList.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-12 text-slate-500">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-10 w-10 mb-3 opacity-40"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                  <p className="text-sm font-semibold">No {name} yet</p>
                </div>
              ) : (
                followersList.map((user) => (
                  <div
                    key={user._id}
                    className="flex items-center gap-4 px-6 py-4 hover:bg-white/5 transition-colors cursor-pointer"
                    onClick={() => {
                      navigate(`/users/profile/${user._id}`);
                      setShow(false);
                    }}
                  >
                    <div className="w-11 h-11 rounded-full overflow-hidden bg-slate-800 ring-2 ring-white/10 shrink-0">
                      <img
                        src={user.profilePic}
                        alt={user.username}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-bold text-white truncate">
                        {user.username}
                      </p>
                      {/* {user.bio && <p className="text-xs text-slate-400 truncate font-medium mt-0.5">{user.bio}</p>} */}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default FollowingerList;
