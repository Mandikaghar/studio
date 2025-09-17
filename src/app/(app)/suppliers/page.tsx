
'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { useInventory } from '@/context/inventory-context';
import { PlusCircle } from 'lucide-react';


export default function SuppliersPage() {
    const { suppliers } = useInventory();

    return (
        <div className="p-4 md:p-8">
             <header className="mb-8">
                <h1 className="text-3xl font-bold font-headline">Supplier Management</h1>
                <p className="text-muted-foreground">
                Keep track of your vendors and their contact information.
                </p>
            </header>

            <Card>
                 <CardHeader className="flex flex-row items-center justify-between">
                    <div>
                        <CardTitle>Supplier List</CardTitle>
                        <CardDescription>All your registered suppliers.</CardDescription>
                    </div>
                    <Button>
                        <PlusCircle className="mr-2" /> Add Supplier
                    </Button>
                </CardHeader>
                <CardContent>
                     <Table>
                        <TableHeader>
                        <TableRow>
                            <TableHead>Supplier Name</TableHead>
                            <TableHead>Contact Person</TableHead>
                            <TableHead>Phone</TableHead>
                            <TableHead>Email</TableHead>
                        </TableRow>
                        </TableHeader>
                        <TableBody>
                        {suppliers.map(supplier => (
                            <TableRow key={supplier.id}>
                                <TableCell className="font-medium">{supplier.name}</TableCell>
                                <TableCell>{supplier.contactPerson || 'N/A'}</TableCell>
                                <TableCell>{supplier.phone}</TableCell>
                                <TableCell>{supplier.email || 'N/A'}</TableCell>
                            </TableRow>
                        ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    )
}
