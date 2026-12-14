import QRCode from 'react-qr-code'

export default function QRCodeDisplay({secretKey, setSecretKey}){
    function handleBack(){
        window.location.href = '#login'
    }
    function handleContinue(){
        setSecretKey('')
        window.location.href = '#validate'
    }

    return (
        <main className="bg-sky-50 w-screen h-screen flex items-center justify-center">
            <div className="w-md h-md rounded-lg shadow-lg py-1 bg-white">
                <div className='text-lg font-bold pl-6 py-3'>
                    <p>Scan with Google Authenticator app:</p>
                </div>
                <div className='w-full place-items-center object-center align-middle my-2 bg-sky-50 py-4'>
                    <QRCode value={secretKey} size={200} />
                </div>
                <div className='flex justify-between px-6 py-2'>
                    <button onClick={handleBack} className='border rounded-full px-5 py-2 hover:bg-gray-200 cursor-pointer'>Back</button>
                    <button onClick={handleContinue} className='rounded-full px-5 py-2 bg-sky-400 hover:bg-sky-600 cursor-pointer'>Continue</button>
                </div>
            </div>
        </main>
    )
}