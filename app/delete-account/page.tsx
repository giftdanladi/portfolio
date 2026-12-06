import Aside from "@/components/Aside"
import DeleteAccount from "@/components/DeleteAccount"
import pageanim from '@/animations/pageanim.json'
import dynamic from "next/dynamic"
import type { Metadata } from "next"

const Loader = dynamic(() => import("@/components/Loader"), {
  ssr: false,
})

export const metadata: Metadata = {
  title: 'Delete Account | Gift Danladi',
  description: 'Request deletion of your Fdrelance Mate or Lazan account.',
}

export default function DeleteAccountPage() {
    return (
        <main className='w-full flex mt-32 gap-5'>
            <Aside />
            <Loader animationData={pageanim}>
                <DeleteAccount />
            </Loader>
        </main>
    )
}