import { animate, AnimatePresence, motion } from "framer-motion"
import { exit } from "process"


export function TransitionPage() {
    return (
        <AnimatePresence>
            <motion.div className="fixed bottom-0 right-full w-screen h-screen z-30 bg-secondary"
            variants={transitionVariantsPage}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={{delay:0.2, duration:0.6, ease:"easeInOut"}}
            > 
            </motion.div>


            <motion.div className="fixed bottom-0 right-full w-screen h-screen z-20 bg-secondary/70 opacity-60"
            variants={transitionVariantsPage}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={{delay:0.3, duration:0.6, ease:"easeInOut"}}
            > 

            </motion.div>
        </AnimatePresence>
    )
}

const transitionVariantsPage = {
    initial:{
        x: "100%",
        with:"100%"
    },
    animate: {
        x:"0%",
        with:"0%"
    },
    exit:{
        x:["0%", "100%"],
        with:["0%", "100%"]
    }
}