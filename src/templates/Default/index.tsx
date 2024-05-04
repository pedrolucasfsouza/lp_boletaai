import {TemplateProps} from "@/types";
import React, {Suspense} from "react";
import {FallbackLoader} from "@/components/FallbackLoader";
import Layout from "./layout"



export function DefaultTemplate({children}: TemplateProps) {
    return (
        // <Suspense fallback={<FallbackLoader/>}>
            <Suspense>
            <Layout>
                {children}
            </Layout>
        </Suspense>
    )
}